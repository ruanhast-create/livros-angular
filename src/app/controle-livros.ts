import { Injectable } from '@angular/core';
import { Livro } from './livro';

@Injectable({
  providedIn: 'root'
})
export class ControleLivrosService {

  livros: Array<Livro> = [
    {
      codigo: 1,
      codEditora: 1,
      titulo: 'Angular Básico',
      resumo: 'Introdução ao Angular',
      autores: ['José Silva']
    },
    {
      codigo: 2,
      codEditora: 2,
      titulo: 'TypeScript',
      resumo: 'Aprendendo TypeScript',
      autores: ['Maria Souza']
    },
    {
      codigo: 3,
      codEditora: 3,
      titulo: 'Node.js',
      resumo: 'Backend com Node',
      autores: ['Carlos Lima']
    }
  ];

  obterLivros(): Array<Livro> {
    return this.livros;
  }

  incluir(livro: Livro): void {

    const maiorCodigo =
      Math.max(...this.livros.map(l => l.codigo));

    livro.codigo = maiorCodigo + 1;

    this.livros.push(livro);
  }

  excluir(codigo: number): void {

    const indice =
      this.livros.findIndex(
        livro => livro.codigo === codigo
      );

    this.livros.splice(indice, 1);
  }
}