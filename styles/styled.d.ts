import type { AppTheme } from "@/styles/theme";

declare module "styled-components" {
  export interface DefaultTheme extends AppTheme {
    /** Marker so DefaultTheme is not an empty interface extension. */
    readonly __dood?: true;
  }
}
