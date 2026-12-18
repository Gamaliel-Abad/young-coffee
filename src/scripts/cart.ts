import { createCartStore, CART_STORAGE_KEY, MAX_QUANTITY, lineKey } from '../lib/cart';
import {
  buildOrderCode,
  cleanDisplayName,
  dateStampFor,
  loadIssuedCodes,
  rememberIssuedCode,
} from '../lib/order-code';
import { buildOrderMessage, buildWhatsAppUrl } from '../lib/whatsapp';
import { formatPrice } from '../utils/format';
import type {
  CartCatalog,
  CartItemView,
  CartSnapshot,
  CatalogPersonalization,
  CatalogProduct,
} from '../types/cart';

function readCatalog(): CartCatalog | null {
  const node = document.querySelector<HTMLScriptElement>('script[data-cart-catalog]');
  if (!node?.textContent) return null;
  try {
    const parsed = JSON.parse(node.textContent) as CartCatalog;
    if (!parsed || !Array.isArray(parsed.products) || !Array.isArray(parsed.personalizations)) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function itemsLabel(count: number): string {
  return `${count} ${count === 1 ? 'artículo' : 'artículos'}`;
}

function priceTag(option: CatalogPersonalization): string {
  return option.priceDelta > 0 ? `+${formatPrice(option.priceDelta)}` : 'Sin costo';
}

function setupToast() {
  const toast = document.querySelector<HTMLElement>('[data-cart-toast]');
  const text = toast?.querySelector<HTMLElement>('[data-cart-toast-text]') ?? null;
  let timer: number | undefined;

  const hide = () => {
    if (toast) toast.hidden = true;
  };
  const arm = () => {
    window.clearTimeout(timer);
    timer = window.setTimeout(hide, 4200);
  };

  if (toast) {
    toast.addEventListener('pointerenter', () => window.clearTimeout(timer));
    toast.addEventListener('pointerleave', arm);
    toast.addEventListener('focusin', () => window.clearTimeout(timer));
    toast.addEventListener('focusout', arm);
    toast.querySelector('a')?.addEventListener('click', () => {
      window.setTimeout(hide, 120);
    });
  }

  return {
    show(message: string) {
      if (!toast || !text) return;
      text.textContent = message;
      toast.hidden = false;
      arm();
    },
  };
}

/** Punto de entrada único del carrito. Se ejecuta en todas las páginas. */
export function initCart(): void {
  const catalog = readCatalog();
  if (!catalog) return;

  document.documentElement.classList.add('yc-js');

  const store = createCartStore(catalog);
  const toast = setupToast();
  const productsById = new Map(catalog.products.map((product) => [product.id, product]));

  /* ── Header: contador y etiqueta accesible ──────────────────────────── */
  const countNodes = Array.from(document.querySelectorAll<HTMLElement>('[data-cart-count]'));
  const cartLink = document.querySelector<HTMLAnchorElement>('[data-cart-link]');
  let previousCount = store.getSnapshot().totals.itemCount;

  const updateHeader = (snapshot: CartSnapshot, animate: boolean) => {
    const count = snapshot.totals.itemCount;
    countNodes.forEach((node) => {
      node.textContent = String(count);
      if (animate && count > previousCount) {
        node.classList.remove('is-bump');
        void node.offsetWidth;
        node.classList.add('is-bump');
      }
    });
    if (cartLink) {
      cartLink.setAttribute(
        'aria-label',
        count === 0 ? 'Carrito de compras, vacío' : `Carrito de compras, ${itemsLabel(count)}`,
      );
    }
    previousCount = count;
  };

  /* ── Sección del carrito (/menu#carrito) ────────────────────────────── */
  const cartRoot = document.querySelector<HTMLElement>('[data-cart]');
  const cartEmpty = cartRoot?.querySelector<HTMLElement>('[data-cart-empty]') ?? null;
  const cartList = cartRoot?.querySelector<HTMLUListElement>('[data-cart-items]') ?? null;
  const cartTemplate = document.querySelector<HTMLTemplateElement>('[data-cart-item-template]');
  const itemsCountEl = cartRoot?.querySelector<HTMLElement>('[data-cart-items-count]') ?? null;
  const totalEl = cartRoot?.querySelector<HTMLElement>('[data-cart-total]') ?? null;
  const checkoutBtn = cartRoot?.querySelector<HTMLButtonElement>('[data-cart-checkout]') ?? null;
  const clearBtn = cartRoot?.querySelector<HTMLButtonElement>('[data-cart-clear]') ?? null;
  const liveEl = cartRoot?.querySelector<HTMLElement>('[data-cart-live]') ?? null;
  const nameInput = cartRoot?.querySelector<HTMLInputElement>('[data-order-name]') ?? null;
  const nameError = cartRoot?.querySelector<HTMLElement>('[data-order-name-error]') ?? null;
  const codePanel = cartRoot?.querySelector<HTMLElement>('[data-order-code-panel]') ?? null;
  const codeValue = cartRoot?.querySelector<HTMLElement>('[data-order-code-value]') ?? null;
  let firstRender = true;

  /* ── Copiar el código del pedido al portapapeles ─────────────────────── */
  const copyButtons = Array.from(cartRoot?.querySelectorAll<HTMLButtonElement>('[data-order-copy]') ?? []);
  const copyStatus = cartRoot?.querySelector<HTMLElement>('[data-order-copy-status]') ?? null;
  let copyResetTimer: number | undefined;

  const setCopyFeedback = (button: HTMLButtonElement, copied: boolean | null) => {
    const label = button.querySelector<HTMLElement>('[data-order-copy-label]');
    if (copied === null) {
      delete button.dataset.copied;
      if (label && button.dataset.originalLabel) label.textContent = button.dataset.originalLabel;
      return;
    }
    if (copied) button.dataset.copied = 'true';
    else delete button.dataset.copied;
    if (label) label.textContent = copied ? '¡Copiado!' : 'No se pudo copiar';
  };

  const resetCopyButtons = () => {
    window.clearTimeout(copyResetTimer);
    copyButtons.forEach((button) => setCopyFeedback(button, null));
  };

  const writeClipboard = async (text: string): Promise<boolean> => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch {
      /* se intenta el método alternativo */
    }
    try {
      // Alternativa para contextos sin Clipboard API (p. ej. http no seguro): copiar desde un textarea temporal.
      const area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.top = '0';
      area.style.left = '-9999px';
      document.body.append(area);
      area.select();
      const legacyExec = (document as unknown as { execCommand?: (commandId: string) => boolean }).execCommand;
      const ok = legacyExec ? legacyExec.call(document, 'copy') : false;
      area.remove();
      return ok;
    } catch {
      return false;
    }
  };

  copyButtons.forEach((button) => {
    const label = button.querySelector<HTMLElement>('[data-order-copy-label]');
    if (label) button.dataset.originalLabel = label.textContent?.trim() ?? '';
    button.addEventListener('click', () => {
      const code = pendingOrder?.code ?? codeValue?.textContent?.trim() ?? '';
      if (!code) return;
      void writeClipboard(code).then((ok) => {
        resetCopyButtons();
        setCopyFeedback(button, ok);
        if (copyStatus) {
          copyStatus.textContent = ok
            ? `Código ${code} copiado al portapapeles.`
            : 'No se pudo copiar el código. Selecciónalo y cópialo manualmente.';
        }
        copyResetTimer = window.setTimeout(() => setCopyFeedback(button, null), 2200);
      });
    });
  });

  const setOrderNameError = (visible: boolean) => {
    if (nameError) nameError.hidden = !visible;
    if (nameInput) {
      if (visible) nameInput.setAttribute('aria-invalid', 'true');
      else nameInput.removeAttribute('aria-invalid');
    }
  };

  /** Oculta el código mostrado: si el carrito cambia, ese código ya no corresponde al pedido. */
  const hideOrderCode = () => {
    if (codePanel) codePanel.hidden = true;
    if (codeValue) codeValue.textContent = '';
    resetCopyButtons();
  };

  const readOrderStorage = (): Storage | null => {
    try {
      return window.localStorage;
    } catch {
      return null;
    }
  };

  interface PendingOrder {
    code: string;
    name: string;
    signature: string;
  }

  /** Código vigente del pedido actual (se reutiliza si el carrito y el nombre no cambian). */
  let pendingOrder: PendingOrder | null = null;

  const orderSignature = (snapshot: CartSnapshot, customerName: string): string =>
    `${snapshot.items.map((item) => `${item.key}×${item.quantity}`).join('|')}::${customerName}`;

  /* ── Ventana emergente con el código antes de pasar a WhatsApp ──────── */
  const orderDialog = document.querySelector<HTMLDialogElement>('[data-order-dialog]');
  const orderDialogCode = orderDialog?.querySelector<HTMLElement>('[data-order-dialog-code]') ?? null;
  const orderDialogName = orderDialog?.querySelector<HTMLElement>('[data-order-dialog-name]') ?? null;
  const orderContinueBtn = orderDialog?.querySelector<HTMLButtonElement>('[data-order-continue]') ?? null;

  const closeOrderDialog = () => {
    if (!orderDialog || !orderDialog.open) return;
    if (typeof orderDialog.close === 'function') orderDialog.close();
    else orderDialog.removeAttribute('open');
    document.documentElement.classList.remove('yc-modal-open');
  };

  const openOrderDialog = (order: PendingOrder): boolean => {
    if (!orderDialog) return false;
    resetCopyButtons();
    if (orderDialogCode) orderDialogCode.textContent = order.code;
    if (orderDialogName) orderDialogName.textContent = order.name;
    if (typeof orderDialog.showModal === 'function') orderDialog.showModal();
    else orderDialog.setAttribute('open', '');
    document.documentElement.classList.add('yc-modal-open');
    return true;
  };

  const openWhatsAppForOrder = (order: PendingOrder) => {
    const snapshot = store.getSnapshot();
    if (snapshot.totals.itemCount === 0) return;
    const url = buildWhatsAppUrl(
      catalog.whatsapp,
      buildOrderMessage(snapshot, { code: order.code, name: order.name }),
    );
    const opened = window.open(url, '_blank');
    if (opened) {
      try {
        opened.opener = null;
      } catch {
        /* sin acceso al opener */
      }
    } else {
      window.location.href = url;
    }
  };

  orderContinueBtn?.addEventListener('click', () => {
    if (pendingOrder) openWhatsAppForOrder(pendingOrder);
  });

  if (orderDialog) {
    orderDialog.addEventListener('click', (event) => {
      const target = event.target instanceof Element ? event.target : null;
      if (!target) return;
      if (target === orderDialog || target.closest('[data-order-dialog-close]')) closeOrderDialog();
    });

    orderDialog.addEventListener('close', () => {
      document.documentElement.classList.remove('yc-modal-open');
      if (checkoutBtn?.isConnected) checkoutBtn.focus();
    });
  }

  const renderLine = (item: CartItemView): HTMLLIElement | null => {
    if (!cartTemplate) return null;
    const fragment = cartTemplate.content.cloneNode(true) as DocumentFragment;
    const line = fragment.querySelector<HTMLLIElement>('[data-cart-item]');
    if (!line) return null;

    line.dataset.cartKey = item.key;
    line.dataset.productId = item.productId;
    line.dataset.optionsCount = String(item.options.length);

    const name = line.querySelector<HTMLElement>('[data-cart-item-name]');
    const unit = line.querySelector<HTMLElement>('[data-cart-item-unit-price]');
    const optionsList = line.querySelector<HTMLUListElement>('[data-cart-item-options]');
    const quantity = line.querySelector<HTMLOutputElement>('[data-cart-item-quantity]');
    const subtotal = line.querySelector<HTMLElement>('[data-cart-item-subtotal]');

    if (name) name.textContent = item.name;
    if (unit) unit.textContent = formatPrice(item.unitPrice);
    if (quantity) quantity.textContent = String(item.quantity);
    if (subtotal) subtotal.textContent = formatPrice(item.lineTotal);

    if (optionsList) {
      optionsList.replaceChildren();
      if (item.options.length === 0) {
        optionsList.hidden = true;
      } else {
        optionsList.hidden = false;
        item.options.forEach((label) => {
          const optionItem = document.createElement('li');
          optionItem.textContent = label;
          optionsList.append(optionItem);
        });
      }
    }

    const customizable = productsById.get(item.productId)?.customizable ?? false;

    line.querySelectorAll<HTMLButtonElement>('[data-cart-action]').forEach((button) => {
      const action = button.dataset.cartAction;
      if (action === 'decrement') {
        button.disabled = item.quantity <= 1;
        button.setAttribute('aria-label', `Disminuir cantidad de ${item.name}`);
      } else if (action === 'increment') {
        button.disabled = item.quantity >= MAX_QUANTITY;
        button.setAttribute('aria-label', `Aumentar cantidad de ${item.name}`);
      } else if (action === 'edit') {
        button.hidden = !customizable;
        button.setAttribute('aria-label', `Editar opciones de ${item.name}`);
      } else if (action === 'remove') {
        button.setAttribute('aria-label', `Eliminar ${item.name} del carrito`);
      }
    });

    return line;
  };

  const renderCart = (snapshot: CartSnapshot) => {
    if (!cartRoot || !cartList) return;

    // Si el carrito cambió, el código anterior ya no corresponde al pedido.
    hideOrderCode();
    pendingOrder = null;
    closeOrderDialog();

    const isEmpty = snapshot.items.length === 0;
    if (cartEmpty) cartEmpty.hidden = !isEmpty;

    cartList.replaceChildren();
    if (!isEmpty) {
      snapshot.items.forEach((item) => {
        const line = renderLine(item);
        if (line) cartList.append(line);
      });
    }

    if (itemsCountEl) itemsCountEl.textContent = String(snapshot.totals.itemCount);
    if (totalEl) totalEl.textContent = formatPrice(snapshot.totals.total);
    if (checkoutBtn) checkoutBtn.disabled = isEmpty;
    if (clearBtn) {
      clearBtn.hidden = isEmpty;
      const wrapper = clearBtn.parentElement;
      if (wrapper) wrapper.hidden = isEmpty;
    }

    if (liveEl && !firstRender) {
      liveEl.textContent = isEmpty
        ? 'Carrito vacío.'
        : `Carrito actualizado: ${itemsLabel(snapshot.totals.itemCount)}. Total: ${formatPrice(snapshot.totals.total)}.`;
    }
    firstRender = false;
  };

  const handleSnapshot = (snapshot: CartSnapshot) => {
    updateHeader(snapshot, true);
    renderCart(snapshot);
  };

  /* ── Diálogo de personalización ─────────────────────────────────────── */
  const dialog = document.querySelector<HTMLDialogElement>('[data-customizer]');
  const dialogForm = dialog?.querySelector<HTMLFormElement>('[data-customizer-form]') ?? null;
  const dialogTitle = dialog?.querySelector<HTMLElement>('[data-customizer-name]') ?? null;
  const dialogBase = dialog?.querySelector<HTMLElement>('[data-customizer-base]') ?? null;
  const dialogMedia = dialog?.querySelector<HTMLElement>('[data-customizer-media]') ?? null;
  const dialogImg = dialog?.querySelector<HTMLImageElement>('[data-customizer-img]') ?? null;
  const dialogOptions = dialog?.querySelector<HTMLElement>('[data-customizer-options]') ?? null;
  const dialogPrice = dialog?.querySelector<HTMLElement>('[data-customizer-price]') ?? null;
  const dialogAdd = dialog?.querySelector<HTMLButtonElement>('[data-customizer-add]') ?? null;

  interface CustomizerPrefill {
    key: string;
    optionIds: string[];
    choices: Record<string, string>;
    quantity: number;
  }

  let customizing: CatalogProduct | null = null;
  let editing: { key: string; productId: string } | null = null;
  let lastTrigger: HTMLElement | null = null;

  const buildOptionsMarkup = (): string => {
    const milk = catalog.personalizations.filter((option) => option.group === 'leche');
    const extras = catalog.personalizations.filter((option) => option.group === 'extra');
    const parts: string[] = [];

    if (milk.length > 0) {
      parts.push('<fieldset class="yc-optgroup"><legend>Leche</legend><div class="yc-optchips">');
      parts.push(
        '<label class="yc-optchip"><input type="radio" name="yc-milk" value="" checked /><span>Sin preferencia</span></label>',
      );
      for (const option of milk) {
        parts.push(
          `<label class="yc-optchip"><input type="radio" name="yc-milk" value="${escapeHtml(option.id)}" /><span>${escapeHtml(option.name)} <em>${priceTag(option)}</em></span></label>`,
        );
      }
      parts.push('</div></fieldset>');
    }

    if (extras.length > 0) {
      parts.push(
        '<fieldset class="yc-optgroup"><legend>Extras</legend><div class="yc-optchips yc-optchips--stack">',
      );
      for (const option of extras) {
        parts.push('<div class="yc-optrow">');
        parts.push(
          `<label class="yc-optchip"><input type="checkbox" data-option-id="${escapeHtml(option.id)}" value="${escapeHtml(option.id)}" /><span>${escapeHtml(option.name)} <em>+${formatPrice(option.priceDelta)}</em></span></label>`,
        );
        if (option.choices && option.choices.length > 0) {
          parts.push(
            `<div class="yc-optchoices" data-choices-for="${escapeHtml(option.id)}" hidden><span class="yc-optchoices__label">${escapeHtml(option.shortName ?? 'Opción')}:</span>`,
          );
          option.choices.forEach((choice, index) => {
            parts.push(
              `<label class="yc-optchip yc-optchip--sm"><input type="radio" name="yc-choice-${escapeHtml(option.id)}" value="${escapeHtml(choice)}" ${index === 0 ? 'checked' : ''} /><span>${escapeHtml(choice)}</span></label>`,
            );
          });
          parts.push('</div>');
        }
        parts.push('</div>');
      }
      parts.push('</div></fieldset>');
    }

    return parts.join('');
  };

  const computeCustomizerTotal = (): number => {
    if (!customizing) return 0;
    let total = customizing.price;
    if (!dialogForm) return total;

    const milk = dialogForm.querySelector<HTMLInputElement>('input[name="yc-milk"]:checked');
    if (milk?.value) {
      const option = catalog.personalizations.find((item) => item.id === milk.value);
      if (option) total += option.priceDelta;
    }

    dialogForm
      .querySelectorAll<HTMLInputElement>('input[type="checkbox"][data-option-id]:checked')
      .forEach((input) => {
        const option = catalog.personalizations.find((item) => item.id === input.dataset.optionId);
        if (option) total += option.priceDelta;
      });
    return total;
  };

  const updateCustomizerPrice = () => {
    if (!customizing) return;
    const total = computeCustomizerTotal();
    if (dialogPrice) dialogPrice.textContent = formatPrice(total);
    if (dialogAdd) {
      dialogAdd.textContent = `${editing ? 'Guardar cambios' : 'Agregar al carrito'} · ${formatPrice(total)}`;
    }
  };

  /** Marca en el diálogo las opciones guardadas de una línea del carrito. */
  const applyPrefill = (options: HTMLElement, prefill: CustomizerPrefill) => {
    const selected = new Set(prefill.optionIds);
    const milkId = prefill.optionIds.find(
      (id) => catalog.personalizations.find((option) => option.id === id)?.group === 'leche',
    );

    options.querySelectorAll<HTMLInputElement>('input[name="yc-milk"]').forEach((input) => {
      input.checked = milkId ? input.value === milkId : input.value === '';
    });

    options.querySelectorAll<HTMLInputElement>('input[type="checkbox"][data-option-id]').forEach((input) => {
      const id = input.dataset.optionId ?? '';
      const option = catalog.personalizations.find((item) => item.id === id);
      const isChecked = selected.has(id);
      input.checked = isChecked;
      const choicesBox = options.querySelector<HTMLElement>(`[data-choices-for="${id}"]`);
      if (choicesBox) {
        choicesBox.hidden = !isChecked;
        if (isChecked && option?.choices?.length) {
          const choice = prefill.choices[id] ?? option.choices[0];
          choicesBox.querySelectorAll<HTMLInputElement>('input[type="radio"]').forEach((radio) => {
            radio.checked = radio.value === choice;
          });
        }
      }
    });
  };

  /** Tras guardar una edición, enfoca el botón "Editar opciones" de la línea resultante. */
  const focusEditButton = (key: string, productId: string) => {
    const lines = Array.from(cartList?.querySelectorAll<HTMLElement>('[data-cart-item]') ?? []);
    const target =
      lines.find((el) => el.dataset.cartKey === key) ??
      lines.find((el) => el.dataset.productId === productId);
    target?.querySelector<HTMLButtonElement>('[data-cart-action="edit"]')?.focus();
  };

  const openCustomizer = (
    product: CatalogProduct,
    trigger: HTMLElement,
    prefill?: CustomizerPrefill,
  ) => {
    if (!dialog || !dialogOptions || !product.customizable) return;
    customizing = product;
    editing = prefill ? { key: prefill.key, productId: product.id } : null;
    lastTrigger = trigger;

    if (dialogTitle) dialogTitle.textContent = product.name;

    // Recorte del producto que se está personalizando (decorativo: el nombre ya está en el título).
    if (dialogMedia && dialogImg) {
      if (product.image) {
        if (dialogImg.getAttribute('src') !== product.image) dialogImg.src = product.image;
        dialogMedia.hidden = false;
      } else {
        dialogImg.removeAttribute('src');
        dialogMedia.hidden = true;
      }
    }

    if (dialogBase) {
      dialogBase.textContent = prefill
        ? `Editando opciones${prefill.quantity > 1 ? ` de ${prefill.quantity} piezas` : ''} · Precio base: ${formatPrice(product.price)}.`
        : `Precio base: ${formatPrice(product.price)}. Ajusta lo que quieras o agrégalo tal cual.`;
    }
    dialogOptions.innerHTML = buildOptionsMarkup();
    if (prefill) applyPrefill(dialogOptions, prefill);
    updateCustomizerPrice();

    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');

    document.documentElement.classList.add('yc-modal-open');
  };

  const closeCustomizer = () => {
    if (!dialog) return;
    if (dialog.open) {
      if (typeof dialog.close === 'function') dialog.close();
      else dialog.removeAttribute('open');
    }
    document.documentElement.classList.remove('yc-modal-open');
  };

  if (dialog) {
    dialog.addEventListener('change', (event) => {
      const input = event.target;
      if (!(input instanceof HTMLInputElement)) return;
      if (input.type === 'checkbox' && input.dataset.optionId && dialogOptions) {
        const choicesBox = dialogOptions.querySelector<HTMLElement>(
          `[data-choices-for="${input.dataset.optionId}"]`,
        );
        if (choicesBox) choicesBox.hidden = !input.checked;
      }
      updateCustomizerPrice();
    });

    dialog.addEventListener('click', (event) => {
      const target = event.target instanceof Element ? event.target : null;
      if (!target) return;
      if (target === dialog) {
        closeCustomizer();
        return;
      }
      if (target.closest('[data-customizer-close]')) closeCustomizer();
    });

    dialog.addEventListener('close', () => {
      document.documentElement.classList.remove('yc-modal-open');
      customizing = null;
      editing = null;
      const trigger = lastTrigger;
      lastTrigger = null;
      // Si la línea se volvió a pintar (al guardar cambios), el botón original ya no existe:
      // el foco se reasigna tras actualizar el carrito.
      if (trigger?.isConnected) trigger.focus();
    });

    dialogForm?.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!customizing) return;

      const product = customizing;
      const optionIds: string[] = [];
      const choices: Record<string, string> = {};

      const milk = dialogForm.querySelector<HTMLInputElement>('input[name="yc-milk"]:checked');
      if (milk?.value) optionIds.push(milk.value);

      dialogForm
        .querySelectorAll<HTMLInputElement>('input[type="checkbox"][data-option-id]:checked')
        .forEach((input) => {
          const id = input.dataset.optionId;
          if (!id) return;
          optionIds.push(id);
          const option = catalog.personalizations.find((item) => item.id === id);
          if (option?.choices && option.choices.length > 0) {
            const selected = dialogForm.querySelector<HTMLInputElement>(
              `input[name="yc-choice-${id}"]:checked`,
            );
            choices[id] = selected?.value || option.choices[0];
          }
        });

      const currentEdit = editing;
      if (currentEdit) {
        closeCustomizer();
        const updated = store.update(currentEdit.key, { optionIds, choices });
        if (updated) {
          focusEditButton(currentEdit.key, currentEdit.productId);
          const count = store.getSnapshot().totals.itemCount;
          toast.show(`${product.name} actualizado · ${itemsLabel(count)}`);
        } else {
          toast.show(`${product.name} ya no está en el carrito`);
        }
        return;
      }

      const added = store.add({ productId: product.id, quantity: 1, optionIds, choices });
      closeCustomizer();
      if (added) {
        const count = store.getSnapshot().totals.itemCount;
        toast.show(`${product.name} agregado · ${itemsLabel(count)}`);
      }
    });
  }

  /* ── Clics globales: agregar rápido / personalizar ──────────────────── */
  document.addEventListener('click', (event) => {
    const target = event.target instanceof Element ? event.target : null;
    if (!target) return;

    const addButton = target.closest<HTMLButtonElement>('[data-cart-add]');
    if (addButton) {
      const productId = addButton.dataset.cartAdd;
      const product = productId ? productsById.get(productId) : undefined;
      if (!productId || !product) return;
      const added = store.add({ productId, quantity: 1 });
      if (added) {
        const count = store.getSnapshot().totals.itemCount;
        toast.show(`${product.name} agregado · ${itemsLabel(count)}`);
      }
      return;
    }

    const customizeButton = target.closest<HTMLButtonElement>('[data-cart-customize]');
    if (customizeButton) {
      const productId = customizeButton.dataset.cartCustomize;
      const product = productId ? productsById.get(productId) : undefined;
      if (product) openCustomizer(product, customizeButton);
    }
  });

  /* ── Interacciones de la sección del carrito ────────────────────────── */
  cartRoot?.addEventListener('click', (event) => {
    const target = event.target instanceof Element ? event.target : null;
    if (!target) return;

    if (target.closest('[data-cart-clear]')) {
      store.clear();
      toast.show('Carrito vaciado');
      return;
    }

    if (target.closest('[data-cart-checkout]')) {
      const snapshot = store.getSnapshot();
      if (snapshot.totals.itemCount === 0) return;

      // 1) El nombre es obligatorio para generar el código del pedido.
      const customerName = cleanDisplayName(nameInput?.value ?? '');
      if (!customerName) {
        setOrderNameError(true);
        nameInput?.focus();
        toast.show('Escribe tu nombre para generar tu código de pedido');
        return;
      }
      setOrderNameError(false);
      if (nameInput) nameInput.value = customerName;

      // 2) Código DDMM-NOMBRE-LNLN (día y mes de hoy en CDMX + nombre + 2 letras y 2 números).
      //    Si el carrito y el nombre no cambiaron, se reutiliza el código ya mostrado.
      const signature = orderSignature(snapshot, customerName);
      if (!pendingOrder || pendingOrder.signature !== signature) {
        const storage = readOrderStorage();
        const now = new Date();
        const today = dateStampFor(now);
        const generated = buildOrderCode({
          name: customerName,
          date: now,
          issued: loadIssuedCodes(storage, today),
        });
        rememberIssuedCode(storage, today, generated.code);
        pendingOrder = { code: generated.code, name: generated.displayName, signature };
      }
      const order = pendingOrder;

      // 3) El código se muestra en el resumen y, antes de WhatsApp, en una ventana emergente.
      if (codePanel) codePanel.hidden = false;
      if (codeValue) codeValue.textContent = order.code;
      toast.show(`Tu código de pedido es ${order.code}`);
      if (!openOrderDialog(order)) openWhatsAppForOrder(order);
      return;
    }

    const actionButton = target.closest<HTMLButtonElement>('[data-cart-action]');
    if (!actionButton) return;
    const line = actionButton.closest<HTMLElement>('[data-cart-item]');
    const key = line?.dataset.cartKey;
    if (!key) return;

    const action = actionButton.dataset.cartAction;
    const before = store.getSnapshot().items.find((item) => item.key === key);

    if (action === 'edit') {
      const rawLine = store.getLines().find((item) => lineKey(item) === key);
      const product = rawLine ? productsById.get(rawLine.productId) : undefined;
      if (rawLine && product) {
        openCustomizer(product, actionButton, {
          key,
          optionIds: rawLine.optionIds,
          choices: rawLine.choices,
          quantity: rawLine.quantity,
        });
      }
    } else if (action === 'increment') {
      store.increment(key);
    } else if (action === 'decrement') {
      store.decrement(key);
    } else if (action === 'remove') {
      store.remove(key);
      if (before) toast.show(`${before.name} eliminado del carrito`);
    }
  });

  /* ── Nombre del cliente: limpia el error al escribir y permite Enter para finalizar ── */
  nameInput?.addEventListener('input', () => {
    if (nameInput.getAttribute('aria-invalid') === 'true') setOrderNameError(false);
  });

  nameInput?.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter') return;
    event.preventDefault();
    checkoutBtn?.click();
  });

  /* ── Sincronización entre pestañas ──────────────────────────────────── */
  window.addEventListener('storage', (event) => {
    if (event.key === CART_STORAGE_KEY) store.reload();
  });

  /* ── Arranque ───────────────────────────────────────────────────────── */
  store.subscribe(handleSnapshot);
  const initial = store.getSnapshot();
  updateHeader(initial, false);
  renderCart(initial);
}
