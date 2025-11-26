import 'styled-components';

import { WebTheme } from '@speeki/theme';

import { ThemeType } from '@@types/CommonTypes';

declare module 'styled-components' {
    export interface DefaultTheme extends ThemeType, WebTheme {}
}
