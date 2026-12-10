import './bootstrap';
import { createApp } from 'vue';
import swal from 'sweetalert';

window.swal = swal;

import ExampleComponent from './components/ExampleComponent.vue';
import CategoryComponent from './components/CategoryComponent.vue';
import ArticleComponent from './components/ArticleComponent.vue';
import ReportComponent from './components/ReportComponent.vue';

const app = createApp({});

app.component('example-component', ExampleComponent);
app.component('category-component', CategoryComponent);
app.component('article-component', ArticleComponent);
app.component('report-component', ReportComponent);

app.mount('#app');
