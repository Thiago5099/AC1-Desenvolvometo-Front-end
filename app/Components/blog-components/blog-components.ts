import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

type Produto = { post: string};


@Component({
  selector: 'app-blog-components',
  imports: [FormsModule],
  templateUrl: './blog-components.html',
  styleUrls: ['./blog-components.css']
})
export class BlogComponents {
  titulo: string = 'Adoção de cachorros';
  autor: string = 'Ana Julia';
dia: number = 22;
  mes: number = 0.2;
  ano: number = 2025;
  conteudo: string = 'Minha cachorrinha teve vários filhotinhos, quem quiser adotar um, é só curtir e comentar.';
  Valor: number = 0;
  comentario: string = '';

  incrementar() {
    this.Valor++;
  }

  produtos: Produto[] = [
  ];

  novo: Produto = { post: ''};

  add() {
    if (!this.novo.post)
      return;
    this.produtos.push({ ...this.novo });
    this.novo = { post: ''};
  }

  remover(i: number) {
    this.produtos.splice(i, 1);
  }


}

