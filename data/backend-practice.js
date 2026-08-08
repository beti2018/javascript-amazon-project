import { products } from "./products";

const xhr = new XMLHttpRequest();
xhr.addEventListener('load', () =>{
    products= JSON.parse(xhr.response);
});
xhr.open('GET', 'https://supersimplebackend.dev');
xhr.send();
