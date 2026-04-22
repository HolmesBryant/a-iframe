/**
 * @file a-iframe.test.js
 * Test suite for the AIframe custom element using ATestRunner.
 */

import ATestRunner from './ATestRunner.min.js';
import AIframe from '../src/a-iframe.js'; // Ensure the element is registered

const runner = new ATestRunner(import.meta.url);
runner.output = 'a-testresults'
const { group, test, wait } = runner;

group("Component Initialization", () => {
  test("Custom element is registered", () => customElements.get('a-iframe') !== undefined, true);

  test("Initializes Shadow DOM, iframe, and slot safely in constructor", () => {
    const el = document.createElement('a-iframe');
    const hasShadow = !!el.shadowRoot;
    const hasIframe = !!el.shadowRoot.querySelector('iframe');
    const hasSlot = !!el.shadowRoot.querySelector('slot');
    return hasShadow && hasIframe && hasSlot;
  }, true);
});

group("Attribute Proxying", () => {
  test("Standard attributes sync to the internal iframe", () => {
    const el = document.createElement('a-iframe');
    el.setAttribute('name', 'test-frame');
    const iframe = el.shadowRoot.querySelector('iframe');
    return iframe.getAttribute('name');
  }, 'test-frame');

  test("Boolean attributes toggle correctly on the internal iframe", () => {
    const el = document.createElement('a-iframe');
    el.setAttribute('allowfullscreen', '');
    const iframe = el.shadowRoot.querySelector('iframe');
    return iframe.hasAttribute('allowfullscreen');
  }, true);

  test("Removing an attribute removes it from the internal iframe", () => {
    const el = document.createElement('a-iframe');
    el.setAttribute('title', 'temp-title');
    el.removeAttribute('title');
    const iframe = el.shadowRoot.querySelector('iframe');
    return iframe.hasAttribute('title');
  }, false);
});

group("Slot Content Injection (srcdoc)", async () => {
  test("Maps raw HTML child nodes to iframe srcdoc", async () => {
    const el = document.createElement('a-iframe');
    document.body.append(el); // Must be in DOM for slotchange event
    el.innerHTML = '<h1>Hello World</h1>';

    // Wait for the asynchronous slotchange event to fire and update
    await wait(50);
    const iframe = el.shadowRoot.querySelector('iframe');
    const result = iframe.srcdoc;
    el.remove();
    return result;
  }, '<h1>Hello World</h1>');

  test("Extracts and maps textarea content to iframe srcdoc", async () => {
    const el = document.createElement('a-iframe');
    document.body.append(el);
    const textarea = document.createElement('textarea');
    textarea.value = '<p>Secure Injection</p>';
    el.append(textarea);

    await wait(50);
    const iframe = el.shadowRoot.querySelector('iframe');
    const result = iframe.srcdoc;
    const isHidden = textarea.hidden;
    el.remove();

    // Verifies it sets the srcdoc and hides the textarea
    return result === '<p>Secure Injection</p>' && isHidden;
  }, true);
});

group("Resize Calculation", async () => {
  test("Calculates and applies height correctly via ResizeObserver mock", async () => {
    const el = document.createElement('a-iframe');
    document.body.append(el);

    // Mock ResizeObserver Entry Array. ScrollHeight=100 -> +1 (isNaN check) -> +20 (padding)
    el.resize([{ target: { scrollHeight: 100 } }]);

    // Wait for the requestAnimationFrame callback to fire
    await wait(50);
    const result = el.style.height;
    el.remove();
    return result;
  }, '121px');

  test("Calculates and applies height correctly via direct number input", async () => {
    const el = document.createElement('a-iframe');
    document.body.append(el);

    // Direct value: 50 -> +1 (isNaN check) -> +20 (padding)
    el.resize(50);

    await wait(50);
    const result = el.style.height;
    el.remove();
    return result;
  }, '71px');
});

runner.run();
