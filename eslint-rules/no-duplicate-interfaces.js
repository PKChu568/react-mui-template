/**
 * ESLint rule to disallow duplicate TypeScript interface declarations in the same file.
 */

const rule = {
  meta: {
    type: 'problem',
    docs: {
      description: 'Disallow duplicate interface declarations in the same file',
      recommended: false,
    },
    messages: {
      duplicate: 'Duplicate interface name "{{name}}" declared. Remove or rename the duplicate.',
    },
    schema: [],
  },

  create(context) {
    // Track interface names seen in this file
    const seen = new Map();

    return {
      TSInterfaceDeclaration(node) {
        // node.id should be an Identifier for interface declarations
        const id = node.id && node.id.name;
        if (!id) return;

        if (seen.has(id)) {
          context.report({ node: node.id, messageId: 'duplicate', data: { name: id } });
        } else {
          seen.set(id, node);
        }
      },
    };
  },
};

export default rule;
