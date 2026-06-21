import { Component, OnInit } from '@angular/core';

import { Livro } from '../livro';
import { Editora } from '../editora';

// Corrigido: removido o ".service" do caminho do arquivo
import { ControleLivrosService } from '../controle-livros';
import { ControleEditoraService } from '../controle-editora';

@Component({
  selector: 'app-livro-lista',
  // Corrigido: ajustado para o nome real do seu HTML
  templateUrl: './livro-lista.html'
})
export class LivroListaComponent implements OnInit {

  public editoras: Array<Editora> = [];
  public livros: Array<Livro> = [];

  constructor(
    private servEditora: ControleEditoraService,
    private servLivros: ControleLivrosService
  ) { }

  ngOnInit(): void {
    this.editoras = this.servEditora.getEditoras();
    this.livros = this.servLivros.obterLivros();
  }

  excluir = (codigo: number): void => {
    this.servLivros.excluir(codigo);
    this.livros = this.servLivros.obterLivros();
  }

  obterNome = (codEditora: number): string => {
    return this.servEditora.getNomeEditora(codEditora);
  }
}