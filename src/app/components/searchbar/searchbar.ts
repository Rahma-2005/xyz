import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Auto } from '../../interface/auto';
import { NgClass } from '@angular/common';
import { NgStyle } from '@angular/common';
@Component({
  selector: 'app-searchbar',
  imports: [NgClass, NgStyle],
  templateUrl: './searchbar.html',
  styleUrl: './searchbar.css',
})
export class Searchbar {

  @Input() autos:Auto[]=[]
  selectedautos:Auto[]=[]
  affichervoiture(car:string){
    this.selectedautos=this.autos.filter(
      x=>x.brand.toLowerCase().startsWith(car.toLowerCase())
    )
    console.log(this.selectedautos)
  }
  @Output() onselectauto=new EventEmitter<Auto>()

  seedetails(auto:Auto){
    this.onselectauto.emit(auto)

  }
  autocardbody(){
    return {'card2':true , 'card1':false}
  }

  couleur(car:Auto){
    if(car.power>10){
      return {'color' :'red'}
    }
    else
      return{'color' :'black'}
  }


}
