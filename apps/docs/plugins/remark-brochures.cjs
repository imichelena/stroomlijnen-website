// Keep SSR and client navigation in agreement; version links before webpack
// calculates chunk hashes. Options include PDF hashes to invalidate MDX caches.
module.exports = function remarkBrochures({versions}) {
  const version = value => typeof value === 'string' ? value.replace(
    /\/brochures\/(Stroomlijnen-[A-Za-z0-9.-]+-Brochure-(?:NL|EN)\.pdf)(?:\?v=[a-f0-9]+)?/g,
    (url, name) => versions[name] ? `/brochures/${name}?v=${versions[name]}` : url
  ) : value;
  return tree => {
    function visit(node) {
      if (node.type === 'link' || node.type === 'definition') node.url = version(node.url);
      for (const attr of Array.isArray(node.attributes) ? node.attributes : []) {
        if (attr.name === 'href') attr.value = version(attr.value);
      }
      for (const child of Array.isArray(node.children) ? node.children : []) visit(child);
    }
    visit(tree);
  };
};
