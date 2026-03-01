// Import CSS stylesheet here
import { Background } from '@libs/components-basics/background';
import { Spacing } from '@libs/components-basics/spacing';
import { Tile } from '@libs/components-basics/tile';
import { NextPage } from 'next';
import { ReactNode } from 'react';

// TODO: abstract to page.md level,
// using Markdown headers, if that's possible?
export const metadata = {
  title: 'Blogs',
  description: 'Blogs',
};

type RootLayoutProps = {
  children: ReactNode;
};

// TODO: refine this into segmented layouts
const RootLayout: NextPage<RootLayoutProps> = ({ children }) => (
  <html lang="en">
    <body>
      <Background color="transparent">
        <Spacing marginY="2xl">
          <Tile type="clear" width="narrow">
            {children}
          </Tile>
        </Spacing>
      </Background>
    </body>
  </html>
);

export default RootLayout;
