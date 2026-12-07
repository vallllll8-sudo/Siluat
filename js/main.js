import { initCardOptions } from "./cards.js";
import { initCatalog } from "./catalog.js";
import { fillResult, initConstructor } from "./constructor.js";
import { initNavigation } from "./navigation.js";
import { initProduct } from "./product.js";
import { initSearch } from "./search.js";

initProduct();
initCatalog();
initConstructor();
fillResult();
initNavigation();
initSearch();
initCardOptions();
