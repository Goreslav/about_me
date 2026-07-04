import './style.styl'
import {renderBook} from './components/book.ts';
import {renderHeader} from "./components/header.ts";
import {renderFooter} from "./components/footer.ts";

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
<section id="center">
  <div>
    <h1>Get started</h1>
    ${renderBook()}
  </div
</section>
`
document.body.insertAdjacentHTML('beforebegin', renderHeader());
document.body.insertAdjacentHTML('afterend', renderFooter());
