import { Component, OnInit} from '@angular/core';
//Rutas, servicio, interfaz.
import { PostInterface } from '../post-interface';
import { PostService } from '../post-service';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';//ngIf, ngFor

@Component({
  selector: 'app-index',
  imports: [RouterModule, CommonModule],
  templateUrl: './index.html',
  styleUrl: './index.css',
})

export class Index implements OnInit {  
  constructor(private postService: PostService, private router: ActivatedRoute){}
    //posts: any;
    posts: PostInterface [] = [];
    message = "";
  
    ngOnInit(): void{
      //this.loadPosts()
      this.postService.getAll().subscribe(res=>{
      this.posts = res;
      console.log(this.posts);
      });
    }

  delete(id: number){
    if (!confirm("Are you sure you want to delete the Post?")) { 
        this.message = "Canceled...!";
        return;
    }
    // Llama al servicio de eliminación
    this.postService.delete(id).subscribe({
        // El bloque 'next' se ejecuta SOLAMENTE si la API devuelve un código de éxito (200 o 204)
        next: () => {
            this.message = `Deleted ID: ${id} successfully!`;
            // FILTRAR: Actualiza la lista en el frontend EXCLUYENDO el post eliminado.Esto solo se hace cuando la eliminación en el backend fue exitosa.
            this.posts = this.posts.filter((post: any) => post.id !== id);
        },
        error: (err) => {
            // Maneja el error si la API falló (ej. el ID no existe o la ruta es incorrecta)
            this.message = `ERROR deleting ID: ${id}. Check console.`;
            console.error('Delete error:', err);
        }
    });
  }

  /*loadPosts(){
    this.postService.getAll().subscribe({
      next: (res) => {
        this.posts = res;
        console.log(this.posts);

      },
      error: (error) => {
        console.log("Error while fetching Posts", error);
      }
    })
  }  */  
}
