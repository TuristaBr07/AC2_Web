import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { RouterLink } from '@angular/router';  
import { Tarefa, TarefaService } from '../tarefa-service'; 

@Component({
  selector: 'app-lista-tarefas',
  standalone: true,
  imports: [CommonModule, RouterLink], 
  templateUrl: './lista-tarefas.html',
  styleUrl: './lista-tarefas.css'
})
export class ListaTarefas {
  tarefas: Tarefa[] = [];

  constructor(private srv: TarefaService) {
    this.tarefas = this.srv.listar();
  }

  remover(id: number): void {
    this.srv.remover(id);
  }

  marcarConcluida(id: number): void {
    this.srv.marcarConcluida(id);
  }
}
