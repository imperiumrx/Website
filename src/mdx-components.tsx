import type { MDXComponents } from "mdx/types";

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h1: (props) => <h1 className="display text-4xl sm:text-6xl" {...props} />,
    ...components,
  };
}
