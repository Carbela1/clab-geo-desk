// Product naming. Do not hard-code the product name anywhere else: edit
// /brand.config.json and everything (HTML, manifest, i18n {{appName}}) follows.
import brand from '../../brand.config.json';

export const BRAND = brand;
export const PRODUCT_NAME: string = brand.productName;
export const PRODUCT_SHORT_NAME: string = brand.shortName;
export const SOURCE_REPO_URL: string = brand.sourceRepoUrl;
export const UPSTREAM_REPO_URL: string = brand.upstreamRepoUrl;
