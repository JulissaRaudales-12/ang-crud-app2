import { Component, OnInit, Inject } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { FormsModule, Validators, FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { PostService } from '../post-service';
import { PostInterface } from '../post-interface';
import { firstValueFrom } from 'rxjs'; // Para mock nada màsen esta ocasion..  

@Component({
  selector: 'app-create',
  imports: [RouterModule, FormsModule, ReactiveFormsModule],
  templateUrl: './create.html',
  styleUrl: './create.css',
})

export class Create implements OnInit{
  //private router = Inject(Router);
  postForm: FormGroup = new FormGroup({});

  constructor(private post: PostService, private builder: FormBuilder, private router: Router) { }

  ngOnInit(): void {
    this.postForm = this.builder.group({
      // El ID va a null o no se incluye, ya que el servidor lo creará
      id: [null], 
      name: ['', Validators.required],
      email: ['', Validators.required, Validators.email],
      mobile: ['', Validators.required],
      department: ['', Validators.required],
    });
  }

  // Usando el enfoque tradicional de Observables con subscribe
  Onsubmit() {
    if (this.postForm.invalid) {
      alert('Por favor, completa todos los campos requeridos.');
      return;
    }
    
    // 1. Obtener los datos actuales del formulario y EXCLUIR el ID
    const { id, ...dataToSend } = this.postForm.value;

    // 2. Realizar la llamada HTTP usando subscribe()
    this.post.create(dataToSend).subscribe({
      next: (newPost: any) => {
        // La respuesta 'newPost' contendrá el ID asignado por el servidor (ej. 8)
        console.log('Post creado con ID:', newPost.id);
        this.postForm.reset();
        alert('Guardado exitosamente!');
        this.router.navigate(["/posts"]);
      },
      error: (error) => {
        // Manejo de errores
        alert('Error al guardar. Revisa que tu JSON server esté activo.');
        console.error(error);
      }
    });
  }
}



//CREATE

/* --- Lógica de obtener y calcular el ID (Simulación de Auto-Incremento) ---
        // 1. Obtener todos los posts del mock JSON
        const posts = await firstValueFrom(this.post.getAll());
        let nextId = 1; // ID inicial si la lista está vacía
        
        if (posts && posts.length > 0) {
            // 2. Encontrar el ID máximo actual y sumarle 1
          const ids: number[] = posts.map(post => post.id || 0); // Maneja null/undefined ID como 0
          const maxId = Math.max(...ids);  
          nextId = maxId + 1;
        }
        // --- Preparar y Enviar la Solicitud --
        // 3. Obtener los datos actuales del formulario
        const postData = this.postForm.value;
        // 4. ASIGNAR EL NUEVO ID (Esto es lo que simula el backend)
        postData.id = nextId; 
        // 5. Enviar el POST con el ID asignado
        await firstValueFrom(this.post.create(postData as PostInterface));
        // 6. Finalizar
      */


        /*    this.post.create(data).subscribe((res => {
      this.postForm.reset();
      alert('Saved!');
      this.router.navigate(["/posts"])
    })); */ 