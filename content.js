console.log("loading no-more-horsi");
/**
 * 
 * @param {Element} node 
 */
function removeEs(node) {
  // Check if the node is a text node
  if (node.nodeType === Node.TEXT_NODE) {
    node.textContent = node.textContent.replaceAll(/horsi/gi, 'hors');
  } else {
    // If it's an element, look at its children
    for (let i = 0; i < node.childNodes.length; i++) {
      removeEs(node.childNodes[i]);
    }
  }
}

// Run the function on the entire body of the page

removeEs(document.body);


// Optional: Observe the page for changes (for dynamic sites like YouTube/Twitter)

const observer = new MutationObserver((mutations) => {
  removeEs(document.body);
});


observer.observe(document.body, { childList: true, subtree: true });
console.log("loaded no-more-horsi");