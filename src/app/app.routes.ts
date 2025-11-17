import { Routes } from '@angular/router';
import { Index } from './post/index';
import { Create } from './post/create/create';
import { Edit } from './post/edit/edit';
import { Show } from './post/show/show';

export const routes: Routes = [
    //{ path: "**", component: Index},
    { path: '', redirectTo: '/posts', pathMatch: 'full' },
    { path: 'posts', component: Index },
    { path: 'posts/create', component: Create },
    { path: 'posts/edit/:postId', component: Edit }, //postID tiene que ser el mismo en el paramas del componente UPDATE!!
    { path: 'posts/:postId', component: Show },

    
];
