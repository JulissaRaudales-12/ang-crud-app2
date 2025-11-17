import { Component, OnInit} from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { PostService } from '../post-service';
import { FormsModule, FormBuilder, FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { PostInterface } from '../post-interface';

@Component({
  selector: 'app-edit',
  imports: [CommonModule, RouterModule, FormsModule, ReactiveFormsModule],
  templateUrl: './edit.html',
  styleUrl: './edit.css',
})

export class Edit implements OnInit{

  // Usamos 'route' para los parámetros y 'router' para la navegación
  constructor(private post: PostService, private fb: FormBuilder, private route: ActivatedRoute, private router: Router) {}

  empId: any;
  empDetails: any; 
  updateForm: FormGroup = new FormGroup({});

  //1Método ngOnInit(): 
  ngOnInit(): void {
  //2Inicializa el formulario UNA SOLA VEZ
    this.updateForm = this.fb.group({
      'name': ['', Validators.required],
      'email': ['', [Validators.required, Validators.email]],
      'mobile': ['', Validators.required],
      'department': ['', Validators.required]
    });

    //3Obtener ID de la ruta /llamar al servicio
    this.route.params.subscribe(routerParams => {
      this.empId = routerParams['postId'];
      console.log('ID obtenido:', this.empId);

      //4Cargar datos del empleado (GET)
      if (this.empId) { 
        this.post.find(this.empId).subscribe({
          next: (details) => { 
            this.empDetails = details;
            console.log('Detalles cargados:', this.empDetails);
            
            // 4. Llenar el formulario con patchValue (NO recrear el formulario)
            this.updateForm.patchValue({
              //id: this.empDetails.id ,
              name: this.empDetails.name,
              email: this.empDetails.data.email,
              mobile: this.empDetails.data.mobile,
              department: this.empDetails.data.department
            });
          },
          error: (err) => {
            console.error('Error al obtener los detalles del empleado:', err);
            alert('Error al cargar datos. Revisa la consola.');
            this.router.navigate(['/posts']);
          }
        });
      }
    });
  }

  OnUpdate() {
    if (this.updateForm.valid && this.empId) { //Validar antes de enviar //Asegura que this.empId tiene un valor
      // Combinar el id con los datos del formulario, //Incluir el ID abajo
      const employeeData = this.updateForm.value;

      console.log('ID a enviar:', this.empId);
      console.log('Datos a enviar:', employeeData);

      this.post.update(this.empId, employeeData).subscribe({
        next: (res) => {
          console.log('Respuesta del servidor:', res);
          alert('Empleado actualizado exitosamente');
          this.router.navigate(['/posts']); 
        },
        error: (err) => {
          console.error('Error al actualizar:', err);
          alert('Error al actualizar: ' + err.message);
        }
      });
    } else {
      alert('Por favor completa todos los campos requeridos');
    }
  }
}