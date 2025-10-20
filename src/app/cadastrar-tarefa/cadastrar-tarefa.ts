import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Tarefa, TarefaService } from '../tarefa-service';

@Component({
  selector: 'app-cadastrar-tarefa',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './cadastrar-tarefa.html',
  styleUrl: './cadastrar-tarefa.css'
})
export class CadastrarTarefa {
  titulo = '';
  descricao = '';

  constructor(private srv: TarefaService) {}

  adicionar(): void {

    if (this.titulo.trim() === '') {
      return; 
    }
   
    const novaTarefa: Tarefa = {
      id: Date.now(), 
      titulo: this.titulo,
      descricao: this.descricao,
      concluida: false
    };

    this.srv.adicionar(novaTarefa);

    this.titulo = '';
    this.descricao = '';
  }
}
