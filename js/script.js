// /* rotate-letters.js — safer version for paged.js and normal pages */
// (function () {
//   // Process text nodes inside a given root (Document, Element, or DocumentFragment)
//   function rotateLettersInRoot(root) {
//     const walker = document.createTreeWalker(
//       root,
//       NodeFilter.SHOW_TEXT,
//       {
//         acceptNode(node) {
//           if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
//           const p = node.parentNode;
//           if (!p) return NodeFilter.FILTER_REJECT;
//           const tag = p.nodeName;
//           const blacklist = ['SCRIPT', 'STYLE', 'NOSCRIPT', 'TEXTAREA', 'CODE', 'PRE', 'OPTION'];
//           if (blacklist.includes(tag)) return NodeFilter.FILTER_REJECT;
//           // skip any element with data-no-rotate or .no-rotate
//           if (p.closest && p.closest('[data-no-rotate], .no-rotate')) return NodeFilter.FILTER_REJECT;
//           return NodeFilter.FILTER_ACCEPT;
//         }
//       },
//       false
//     );

//     // collect nodes first (so we can safely mutate the DOM after)
//     const textNodes = [];
//     let cur;
//     while ((cur = walker.nextNode())) textNodes.push(cur);

//     textNodes.forEach(node => {
//       if (!node.parentNode) return; // defensive
//       const text = node.nodeValue;
//       const frag = document.createDocumentFragment();
//       // use Array.from to preserve surrogate pairs / emojis
//       for (const ch of Array.from(text)) {
//         if (/\s/.test(ch)) {
//           frag.appendChild(document.createTextNode(ch));
//         } else {
//           const span = document.createElement('span');
//           span.className = 'rotated-letter';
//           span.style.display = 'inline-block';
//           span.style.transform = `rotate(${(Math.random() * 20 - 10).toFixed(2)}deg)`;
//           span.textContent = ch;
//           frag.appendChild(span);
//         }
//       }
//       node.parentNode.replaceChild(frag, node);
//     });
//   }

//   function rotateAll() {
//     rotateLettersInRoot(document.body);
//     // process <template> contents too (paged.js uses templates)
//     document.querySelectorAll('template').forEach(t => {
//       if (t.content) rotateLettersInRoot(t.content);
//     });
//   }

//   // inject tiny helper CSS
//   const style = document.createElement('style');
//   style.textContent = `.rotated-letter{transform-origin:50% 50%;}`;
//   document.head.appendChild(style);

//   // run on DOMContentLoaded
//   document.addEventListener('DOMContentLoaded', rotateAll);

//   // export for manual re-run (e.g. after paged.js renders)
//   window.rotateLetters = rotateAll;
// })();
