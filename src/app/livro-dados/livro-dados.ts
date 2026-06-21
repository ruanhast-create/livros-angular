import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common'; 

import { Livro } from '../livro';
import { Editora } from '../editora';

// Caminhos corrigidos sem o ".service"
import { ControleEditoraService } from '../controle-editora';
import { ControleLivrosService } from '../controle-livros';

@Component({
  selector: 'app-livro-dados',
  imports: [FormsModule, CommonModule], 
  templateUrl: './livro-dados.component.html', // 👈 Adicionamos o ".component" aqui
  styleUrl: './livro-dados.component.css'       // 👈 Adicionamos o ".component" aqui também
})
export class LivroDadosComponent implements OnInit {

  public livro: Livro = new Livro();
  public autoresForm: string = '';
  public editoras: Array<Editora> = [];

  constructor(
    private servEditora: ControleEditoraService,
    private servLivros: ControleLivrosService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.editoras = this.servEditora.getEditoras();
  }

  incluir = () : void => {
    this.livro.autores = this.autoresForm.split('\n');
    this.servLivros.incluir(this.livro);
    this.router.navigateByUrl('/lista');
  }
}