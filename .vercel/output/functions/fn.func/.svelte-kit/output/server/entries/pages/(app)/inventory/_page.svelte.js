import { c as compute_rest_props, s as subscribe } from "../../../../chunks/utils.js";
import { c as create_ssr_component, d as spread, f as escape_attribute_value, h as escape_object, a as add_attribute, v as validate_component } from "../../../../chunks/ssr.js";
import { r as readable, w as writable } from "../../../../chunks/index2.js";
import "dequal";
import { clsx } from "clsx";
import { tv } from "tailwind-variants";
import { twMerge } from "tailwind-merge";
const void_element_names = /^(?:area|base|br|col|command|embed|hr|img|input|keygen|link|meta|param|source|track|wbr)$/;
function is_void(name) {
  return void_element_names.test(name) || name.toLowerCase() === "!doctype";
}
function styleToString(style) {
  return Object.keys(style).reduce((str, key) => {
    if (style[key] === void 0)
      return str;
    return str + `${key}:${style[key]};`;
  }, "");
}
({
  type: "hidden",
  "aria-hidden": true,
  hidden: true,
  tabIndex: -1,
  style: styleToString({
    position: "absolute",
    opacity: 0,
    "pointer-events": "none",
    margin: 0,
    transform: "translateX(-100%)"
  })
});
function addEventListener(target, event, handler, options) {
  const events = Array.isArray(event) ? event : [event];
  events.forEach((_event) => target.addEventListener(_event, handler, options));
  return () => {
    events.forEach((_event) => target.removeEventListener(_event, handler, options));
  };
}
const kbd = {
  ALT: "Alt",
  ARROW_DOWN: "ArrowDown",
  ARROW_LEFT: "ArrowLeft",
  ARROW_RIGHT: "ArrowRight",
  ARROW_UP: "ArrowUp",
  BACKSPACE: "Backspace",
  CAPS_LOCK: "CapsLock",
  CONTROL: "Control",
  DELETE: "Delete",
  END: "End",
  ENTER: "Enter",
  ESCAPE: "Escape",
  F1: "F1",
  F10: "F10",
  F11: "F11",
  F12: "F12",
  F2: "F2",
  F3: "F3",
  F4: "F4",
  F5: "F5",
  F6: "F6",
  F7: "F7",
  F8: "F8",
  F9: "F9",
  HOME: "Home",
  META: "Meta",
  PAGE_DOWN: "PageDown",
  PAGE_UP: "PageUp",
  SHIFT: "Shift",
  SPACE: " ",
  TAB: "Tab",
  CTRL: "Control",
  ASTERISK: "*",
  A: "a",
  P: "p"
};
readable(void 0, (set) => {
  function clicked(event) {
    set(event);
    set(void 0);
  }
  const unsubscribe = addEventListener(document, "pointerup", clicked, {
    passive: false,
    capture: true
  });
  return unsubscribe;
});
readable(void 0, (set) => {
  function keydown(event) {
    if (event && event.key === kbd.ESCAPE) {
      set(event);
    }
    set(void 0);
  }
  const unsubscribe = addEventListener(document, "keydown", keydown, {
    passive: false
  });
  return unsubscribe;
});
function getAttrs(builders) {
  const attrs = {};
  builders.forEach((builder) => {
    Object.keys(builder).forEach((key) => {
      if (key !== "action") {
        attrs[key] = builder[key];
      }
    });
  });
  return attrs;
}
const Button$1 = create_ssr_component(($$result, $$props, $$bindings, slots) => {
  let $$restProps = compute_rest_props($$props, ["href", "type", "builders", "el"]);
  let { href = void 0 } = $$props;
  let { type = void 0 } = $$props;
  let { builders = [] } = $$props;
  let { el = void 0 } = $$props;
  const attrs = { "data-button-root": "" };
  if ($$props.href === void 0 && $$bindings.href && href !== void 0)
    $$bindings.href(href);
  if ($$props.type === void 0 && $$bindings.type && type !== void 0)
    $$bindings.type(type);
  if ($$props.builders === void 0 && $$bindings.builders && builders !== void 0)
    $$bindings.builders(builders);
  if ($$props.el === void 0 && $$bindings.el && el !== void 0)
    $$bindings.el(el);
  return `${builders && builders.length ? ` ${((tag) => {
    return tag ? `<${href ? "a" : "button"}${spread(
      [
        {
          type: escape_attribute_value(href ? void 0 : type)
        },
        { href: escape_attribute_value(href) },
        { tabindex: "0" },
        escape_object(getAttrs(builders)),
        escape_object($$restProps),
        escape_object(attrs)
      ],
      {}
    )}${add_attribute("this", el, 0)}>${is_void(tag) ? "" : `${slots.default ? slots.default({}) : ``}`}${is_void(tag) ? "" : `</${tag}>`}` : "";
  })(href ? "a" : "button")}` : ` ${((tag) => {
    return tag ? `<${href ? "a" : "button"}${spread(
      [
        {
          type: escape_attribute_value(href ? void 0 : type)
        },
        { href: escape_attribute_value(href) },
        { tabindex: "0" },
        escape_object($$restProps),
        escape_object(attrs)
      ],
      {}
    )}>${is_void(tag) ? "" : `${slots.default ? slots.default({}) : ``}`}${is_void(tag) ? "" : `</${tag}>`}` : "";
  })(href ? "a" : "button")}`}`;
});
function cn(...inputs) {
  return twMerge(clsx(inputs));
}
const Button = create_ssr_component(($$result, $$props, $$bindings, slots) => {
  let $$restProps = compute_rest_props($$props, ["class", "variant", "size", "builders"]);
  let { class: className = void 0 } = $$props;
  let { variant = "default" } = $$props;
  let { size = "default" } = $$props;
  let { builders = [] } = $$props;
  if ($$props.class === void 0 && $$bindings.class && className !== void 0)
    $$bindings.class(className);
  if ($$props.variant === void 0 && $$bindings.variant && variant !== void 0)
    $$bindings.variant(variant);
  if ($$props.size === void 0 && $$bindings.size && size !== void 0)
    $$bindings.size(size);
  if ($$props.builders === void 0 && $$bindings.builders && builders !== void 0)
    $$bindings.builders(builders);
  return `${validate_component(Button$1, "ButtonPrimitive.Root").$$render(
    $$result,
    Object.assign(
      {},
      { builders },
      {
        class: cn(buttonVariants({ variant, size, className }))
      },
      { type: "button" },
      $$restProps
    ),
    {},
    {
      default: () => {
        return `${slots.default ? slots.default({}) : ``}`;
      }
    }
  )}`;
});
const buttonVariants = tv({
  base: "inline-flex items-center justify-center rounded-md text-sm font-medium whitespace-nowrap ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  variants: {
    variant: {
      default: "bg-primary text-primary-foreground hover:bg-primary/90",
      destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
      outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
      secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
      ghost: "hover:bg-accent hover:text-accent-foreground",
      link: "text-primary underline-offset-4 hover:underline"
    },
    size: {
      default: "h-10 px-4 py-2",
      sm: "h-9 rounded-md px-3",
      lg: "h-11 rounded-md px-8",
      icon: "h-10 w-10"
    }
  },
  defaultVariants: {
    variant: "default",
    size: "default"
  }
});
const Page = create_ssr_component(($$result, $$props, $$bindings, slots) => {
  let $id, $$unsubscribe_id;
  let $$unsubscribe_misc;
  let $$unsubscribe_usable;
  let $event, $$unsubscribe_event;
  let $prop, $$unsubscribe_prop;
  let $image, $$unsubscribe_image;
  let $description, $$unsubscribe_description;
  let $$unsubscribe_type;
  let $weight, $$unsubscribe_weight;
  let $name, $$unsubscribe_name;
  let $value, $$unsubscribe_value;
  let $key, $$unsubscribe_key;
  let $$unsubscribe_valuetype;
  let id = writable("");
  $$unsubscribe_id = subscribe(id, (value2) => $id = value2);
  let name = writable("");
  $$unsubscribe_name = subscribe(name, (value2) => $name = value2);
  let weight = writable("");
  $$unsubscribe_weight = subscribe(weight, (value2) => $weight = value2);
  let type = writable("");
  $$unsubscribe_type = subscribe(type, (value2) => value2);
  let description = writable("");
  $$unsubscribe_description = subscribe(description, (value2) => $description = value2);
  let image = writable("");
  $$unsubscribe_image = subscribe(image, (value2) => $image = value2);
  let prop = writable("");
  $$unsubscribe_prop = subscribe(prop, (value2) => $prop = value2);
  let event = writable("");
  $$unsubscribe_event = subscribe(event, (value2) => $event = value2);
  let usable = writable(false);
  $$unsubscribe_usable = subscribe(usable, (value2) => value2);
  let misc = writable({});
  $$unsubscribe_misc = subscribe(misc, (value2) => value2);
  let key = writable("");
  $$unsubscribe_key = subscribe(key, (value2) => $key = value2);
  let value = writable(null);
  $$unsubscribe_value = subscribe(value, (value2) => $value = value2);
  let valuetype = writable("");
  $$unsubscribe_valuetype = subscribe(valuetype, (value2) => value2);
  $$unsubscribe_id();
  $$unsubscribe_misc();
  $$unsubscribe_usable();
  $$unsubscribe_event();
  $$unsubscribe_prop();
  $$unsubscribe_image();
  $$unsubscribe_description();
  $$unsubscribe_type();
  $$unsubscribe_weight();
  $$unsubscribe_name();
  $$unsubscribe_value();
  $$unsubscribe_key();
  $$unsubscribe_valuetype();
  return `<div class="ml-0 h-auto min-h-screen p-4 dark:bg-[#25252c] lg:ml-64"><div class="relative overflow-y-hidden shadow-md dark:bg-[#131313] sm:rounded-lg lg:rounded-b-xl"><div class="rounded-t-xl bg-white pb-6 dark:bg-[#131313]"><div class="justify-center text-center items-center" data-svelte-h="svelte-loucf"><h1 class="text-2xl font-bold mb-1 text-cyan-400 dark:text-cyan-400 pt-10">Inventory Sniti</h1></div> <div class="grid grid-cols-3 justify-center text-center items-center "><div class="justify-center text-center items-center mx-auto"><span data-svelte-h="svelte-efsmhi">Identificator pentru item sa fie spawnat</span> <input type="text" id="table-search" class="block p-2 mx-auto text-sm text-gray-900 border border-gray-300 rounded-lg w-80 bg-gray-50 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="Id"${add_attribute("value", $id, 0)}></div> <div class="mx-auto"><span data-svelte-h="svelte-v6vfco">Numele itemului care apare in inventar</span> <input type="text" id="table-search" class="block p-2 mx-auto text-sm text-gray-900 border border-gray-300 rounded-lg w-80 bg-gray-50 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="Name"${add_attribute("value", $name, 0)}></div> <div class="mx-auto"><span data-svelte-h="svelte-17kq69l">Greutatea itemului scris in 0.0 de ex 5.4, 5.3 , 5.0</span> <input type="text" id="table-search" class="block p-2 mx-auto text-sm text-gray-900 border border-gray-300 rounded-lg w-80 bg-gray-50 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="Weight"${add_attribute("value", $weight, 0)}></div></div> <div class="grid grid-cols-3 mt-10"><div class="mx-auto"><span data-svelte-h="svelte-od4x9z">Imaginea itemului care apare in inventar</span> <input type="text" id="table-search" class="block p-2 mx-auto text-sm text-gray-900 border border-gray-300 rounded-lg w-80 bg-gray-50 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="Image"${add_attribute("value", $image, 0)}></div> <div class="mx-auto"><span data-svelte-h="svelte-7ae2yq">Prop-ul itemului ex: prop_ld_rail_backpack</span> <input type="text" id="table-search" class="block p-2 mx-auto text-sm text-gray-900 border border-gray-300 rounded-lg w-80 bg-gray-50 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="Prop"${add_attribute("value", $prop, 0)}></div> <div class="mx-auto"><span data-svelte-h="svelte-n4prch">Misc-ul itemului &quot;weapon&quot;: &quot;WEAPON_PISTOL&quot;, &quot;ammo&quot;: 100</span> <div class="grid grid-cols-2 justify-center text-center mx-auto"><input type="text" id="table-search" class="block p-2 mx-auto text-sm text-gray-900 border border-gray-300 rounded-lg w-40 bg-gray-50 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="Key"${add_attribute("value", $key, 0)}><input type="text" id="table-search" class="block p-2 mx-auto text-sm text-gray-900 border border-gray-300 rounded-lg w-40 bg-gray-50 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="Value"${add_attribute("value", $value, 0)}></div> <div class="mx-auto grid grid-cols-1 mt-2"><div><select id="table-search" class="block p-2 mx-auto text-sm text-gray-900 border border-gray-300 rounded-lg w-96 bg-gray-50 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="Value type (string or number)"><option${add_attribute("value", "number", 0)} data-svelte-h="svelte-1xcv68u">Number</option><option${add_attribute("value", "string", 0)} data-svelte-h="svelte-1q88h9e">String</option></select></div></div> <div class="mx-auto grid grid-cols-1 mt-2">${validate_component(Button, "Button").$$render(
    $$result,
    {
      class: "mx-auto justify-center text-center"
    },
    {},
    {
      default: () => {
        return `Add misc`;
      }
    }
  )}</div></div></div> <div class="grid grid-cols-2 mt-10"><div class="mx-auto"><span data-svelte-h="svelte-5d9ns0">Item sau key sau backpack</span> <select id="table-search" class="block p-2 mx-auto text-sm text-gray-900 border border-gray-300 rounded-lg w-80 bg-gray-50 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="Type"><option${add_attribute("value", "item", 0)} data-svelte-h="svelte-9hlnv6">Item</option><option${add_attribute("value", "key", 0)} data-svelte-h="svelte-sucae8">Key</option><option${add_attribute("value", "backpack", 0)} data-svelte-h="svelte-1kfk6os">Backpack</option></select></div> <div class="mx-auto"><span data-svelte-h="svelte-3dft2v">Descrierea itemului</span> <input type="text" id="table-search" class="block p-2 mx-auto text-sm text-gray-900 border border-gray-300 rounded-lg w-80 bg-gray-50 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="Description"${add_attribute("value", $description, 0)}></div></div> <div class="justify-center text-center items-center grid grid-cols-2 mt-10"><div class="mx-auto col-span-1 justify-center text-center"><span data-svelte-h="svelte-1x2umvo">Event-ul itemului pune cv legat de item</span> <input type="text" id="table-search" class="block p-2 mx-auto text-sm text-gray-900 border border-gray-300 rounded-lg w-80 bg-gray-50 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="Event"${add_attribute("value", $event, 0)}></div> <div class="col-span-1 mx-auto justify-center text-center"><span data-svelte-h="svelte-6mvgfg">Usable-ul itemului daca e true se poate folosi daca e false nu se poate folosi</span> <select id="table-search" class="block p-2 mx-auto text-sm text-gray-900 border border-gray-300 rounded-lg w-80 bg-gray-50 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="Usable"><option${add_attribute("value", true, 0)} data-svelte-h="svelte-17yjp92">true</option><option${add_attribute("value", false, 0)} data-svelte-h="svelte-trx0ie">false</option></select></div></div> <div class="justify-center text-center items-center grid grid-cols-3 mt-10"><div>${validate_component(Button, "Button").$$render($$result, { variant: "destructive" }, {}, {
    default: () => {
      return `Clear`;
    }
  })}</div> <div>${validate_component(Button, "Button").$$render($$result, { variant: "destructive" }, {}, {
    default: () => {
      return `Delete`;
    }
  })}</div> <div>${validate_component(Button, "Button").$$render($$result, {}, {}, {
    default: () => {
      return `Create`;
    }
  })}</div></div></div></div></div>`;
});
export {
  Page as default
};
