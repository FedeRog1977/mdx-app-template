import { Typography, TypographyProps } from '@libs/components-basics/typography';
// import {
//   Table,
//   TableProps,
//   TableBody,
//   TableBodyProps,
//   TableCell,
//   TableCellProps,
//   TableHead,
//   TableHeadProps,
//   TableRow,
//   TableRowProps,
// } from '@breeze/basics/table';
// import { HTMLAttributeAnchorTarget } from 'react';

// type LinkProps = LinkBaseProps & { target: HTMLAttributeAnchorTarget | undefined };

const components = {
  h1: ({ children }: TypographyProps) => (
    <Typography variant="h1" paragraphMargins>
      {children}
    </Typography>
  ),
  h2: ({ children }: TypographyProps) => (
    <Typography variant="h2" paragraphMargins>
      {children}
    </Typography>
  ),
  h3: ({ children }: TypographyProps) => (
    <Typography variant="h3" paragraphMargins>
      {children}
    </Typography>
  ),
  h4: ({ children }: TypographyProps) => (
    <Typography variant="h4" paragraphMargins>
      {children}
    </Typography>
  ),
  p: ({ children }: TypographyProps) => (
    <Typography variant="body" paragraphMargins textAlign="justify">
      {children}
    </Typography>
  ),
  small: ({ children }: TypographyProps) => (
    <Typography variant="caption" element="span">
      {children}
    </Typography>
  ),
  sub: ({ children }: TypographyProps) => <Typography variant="tiny">{children}</Typography>,
  sup: ({ children }: TypographyProps) => <Typography variant="tiny">{children}</Typography>,
  // a: ({ children, href, target }: LinkProps) => (
  //   <Link appearance="link" variant="subtleSimple" href={href} newTab={target === '_blank'}>
  //     {children}
  //   </Link>
  // ),
  // TODO: refine into @breeze/basics-web, as-per comment in globals.css
  // code: ({ children }: any) => <code className="variantCode">{children}</code>,
  // img: ({ alt, src }: ImageProps) => <Image src={src} alt={alt} fullWidth />,
  // ul: ({ children }: ListProps) => (
  //   <Spacing marginY="md">
  //     <List variant="bullet">{children}</List>
  //   </Spacing>
  // ),
  // ol: ({ children }: ListProps) => (
  //   <Spacing marginY="md">
  //     <List variant="number">{children}</List>
  //   </Spacing>
  // ),
  // li: ({ children }: ListItemProps) => <ListItem>{children}</ListItem>,
  // table: ({ children }: TableProps) => (
  //   <Spacing marginBottom="md">
  //     <Table>{children}</Table>
  //   </Spacing>
  // ),
  // thead: ({ children }: TableHeadProps) => <TableHead>{children}</TableHead>,
  // tbody: ({ children }: TableBodyProps) => <TableBody>{children}</TableBody>,
  // tr: ({ children }: TableRowProps) => <TableRow>{children}</TableRow>,
  // th: ({ children }: TableCellProps) => <TableCell header>{children}</TableCell>,
  // td: ({ children }: TableCellProps) => <TableCell>{children}</TableCell>,
  // hr: () => <Divider />,
  // pre: ({ children }: any) => (
  //   <Spacing marginY="md">
  //     <Container width="sm">
  //       <Divider />
  //       {children}
  //       <Divider />
  //     </Container>
  //   </Spacing>
  // ),
};

declare global {
  type MDXProvidedComponents = typeof components;
}

export function useMDXComponents(): MDXProvidedComponents {
  return components;
}
