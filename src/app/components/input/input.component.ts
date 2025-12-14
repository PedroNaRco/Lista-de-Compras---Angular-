import { Item } from 'src/app/interfaces/iItem';
import { ListaDeCompraService } from './../../service/lista-de-compra.service';
import { Component, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';

@Component({
  selector: 'app-input',
  templateUrl: './input.component.html',
  styleUrls: ['./input.component.css']
})
export class InputComponent implements OnInit, OnChanges {

  @Input() itemQueVaiSerEditado!: Item;

  editando = false;
  textobtn = 'Salvar Item';

  valorItem!: string;


  constructor(private ListaDeCompraService: ListaDeCompraService) { }

  ngOnInit(): void { }

  adicionarItem() {
    this.ListaDeCompraService.adicionarItem(this.valorItem);
    this.limparCampo();
  }

  limparCampo() {
    this.valorItem = '';
  }

  editarItem() {
    this.ListaDeCompraService.editarItemDaLista(this.itemQueVaiSerEditado, this.valorItem);
    this.limparCampo();
    this.editando = false;
    this.textobtn = "Salvar Item"
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (!changes['itemQueVaiSerEditado'].firstChange && this.itemQueVaiSerEditado) {
      this.editando = true;
      this.textobtn = 'Editar Item'
      this.valorItem = this.itemQueVaiSerEditado.nome;
    }
  }

}
