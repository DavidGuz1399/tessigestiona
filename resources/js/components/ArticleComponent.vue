<template>
    <div class="col-md-12 mt-4">
        <div class="card">
            <div class="card-header">Articulo</div>
            <div class="card-body">
                <h4>Agregar articulo</h4>
                <form @submit.prevent="add" v-if="editarActive==false">
                    <div class="form-group">
                        <select class="form-control" @click="dataSelect" v-model="article.category_id" id="categoria" name="categoria">
                            <option value="" selected disabled>Seleccione una categoria</option>
                            <option v-for="(item,index) in select" :key="index" v-bind:value="item.id">
                                {{item.category_name}}
                            </option>
                        </select>
                        <div v-show="validationErrors.categoria" class="helo-block alert alert-danger">{{ validationErrors.categoria }}</div>
                    </div>
                    <div class="form-group">
                        <input type="number" placeholder="Numero de registro" class="form-control" id="registro" name="registro" v-model="article.registry_number">
                        <div v-show="validationErrors.registro" class="helo-block alert alert-danger">{{ validationErrors.registro }}</div>
                    </div>
                    <div class="form-group">
                        <input type="text" placeholder="Ingrese el nombre" class="form-control" id="name" name="name" v-model="article.name">
                        <div v-show="validationErrors.name" class="helo-block alert alert-danger">{{ validationErrors.name }}</div>
                    </div>
                    <div class="form-group">
                        <input type="number" placeholder="Ingrese la cantidad" class="form-control" id="quantity" name="quantity" v-model="article.quantity">
                        <div v-show="validationErrors.quantity" class="helo-block alert alert-danger">{{ validationErrors.quantity }}</div>
                    </div>
                    <button class="btn btn-success mt-4 mb-4" type="submit">Agregar</button>
                </form>
                <table id="tableArticle" class="table table-bordered table-responsive mt-4">
                    <thead>
                        <tr>
                            <th>Id</th>
                            <th>Nombre categoria</th>
                            <th>Numero de registro</th>
                            <th>Nombre</th>
                            <th>Cantidad</th>
                            <th>Fecha creado</th>
                            <th>Fecha actualizado</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-for="(item,index) in articles" :key="index">
                            <td>{{item.id}}</td>
                            <td>{{item.category.category_name}}</td>
                            <td>{{item.registry_number}}</td>
                            <td>{{item.name}}</td>
                            <td>{{item.quantity}}</td>
                            <td>{{item.created_at}}</td>
                            <td>{{item.updated_at}}</td>
                            <td>
                                <button type="button" class="btn btn-primary" @click="edit(item)" data-toggle="modal" data-target="#editModalArticle">
                                    Editar
                                </button>
                                <button @click="deleteArticle(item.id,index)" class="btn btn-danger">Eliminar</button
                                ></td>
                        </tr>
                    </tbody>
                </table>
                <div ref="categorymodal" class="modal fade" id="editModalArticle" tabindex="-1" role="dialog" aria-labelledby="editModalArticle" aria-hidden="true">
                    <div class="modal-dialog" role="document">
                        <div class="modal-content">
                        <div class="modal-header">
                            <h5 class="modal-title" id="editModalArticle">Editar categoria</h5>
                            <button type="button" class="close" data-dismiss="modal" aria-label="Close">
                            <span aria-hidden="true">&times;</span>
                            </button>
                        </div>
                        <form @submit.prevent="editArticle(article)" v-if="editarActive">
                        <div class="modal-body">
                            <div class="form-group">
                                <select class="form-control" @click="dataSelect" v-model="article.category_id" id="editCategoria" name="categoria">
                                    <option value="" selected disabled>Seleccione una categoria</option>
                                    <option v-for="(item,index) in select" :key="index" v-bind:value="item.id">
                                        {{item.category_name}}
                                    </option>
                                </select>
                                <div v-show="validationErrors.categoria" class="helo-block alert alert-danger">{{ validationErrors.categoria }}</div>
                            </div>
                            <div class="form-group">
                                <input type="number" placeholder="Numero de registro" class="form-control" id="editRegistro" name="registro" v-model="article.registry_number">
                                <div v-show="validationErrors.registro" class="helo-block alert alert-danger">{{ validationErrors.registro }}</div>
                            </div>
                            <div class="form-group">
                                <input type="text" placeholder="Ingrese el nombre" class="form-control" id="editName" name="name" v-model="article.name">
                                <div v-show="validationErrors.name" class="helo-block alert alert-danger">{{ validationErrors.name }}</div>
                            </div>
                            <div class="form-group">
                                <input type="number" placeholder="Ingrese la cantidad" class="form-control" id="editQuantity" name="quantity" v-model="article.quantity">
                                <div v-show="validationErrors.quantity" class="helo-block alert alert-danger">{{ validationErrors.quantity }}</div>
                            </div>
                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-secondary" @click="returnCreate" data-dismiss="modal">Close</button>
                            <button type="submit" class="btn btn-primary">Guardar cambios</button>
                        </div>
                        </form>
                        </div>
                    </div>
                </div>
        </div>
    </div>
    </div>
</template>
<script>
export default {
    data(){
        return{
            articles:[],
            article:{category_id:"",registry_number:"",name:"",quantity:""},
            select:[],
            editarActive:false,
            validationErrors:{}
        }
    },
    created(){
        axios.get('/article').then((res)=>{
            this.articles=res.data;
            $(document).ready( function () {
                $('#tableArticle').DataTable();
            });
        })
    },
    methods:{
        dataSelect(){
            axios.get('/category').then((res)=>{
                this.select=res.data;
            })
        },
        get(){
            axios.get('/article').then((res)=>{
                this.articles=res.data;
                $('#tableArticle').DataTable().destroy();
                $(document).ready( function () {
                    $('#tableArticle').DataTable();
                });
            })
        },
        validateForm(){
            this.validationErrors = {};
            if (!this.article.category_id) {
                this.validationErrors.categoria = 'La categoria es obligatoria.';
            }
            if (this.article.registry_number === '' || this.article.registry_number === null) {
                this.validationErrors.registro = 'El numero de registro es obligatorio.';
            }
            const name = (this.article.name || '').trim();
            if (!name) {
                this.validationErrors.name = 'El nombre es obligatorio.';
            } else if (name.length < 3) {
                this.validationErrors.name = 'El nombre debe tener al menos 3 caracteres.';
            }
            if (this.article.quantity === '' || this.article.quantity === null) {
                this.validationErrors.quantity = 'La cantidad es obligatoria.';
            }
            return Object.keys(this.validationErrors).length === 0;
        },
        add(){
            if (!this.validateForm()) return;
            const params={
                category_id:this.article.category_id,
                registry_number:this.article.registry_number,
                name:this.article.name,
                quantity:this.article.quantity
            }
            axios.post('/article',params).then((res)=>{
                this.get();
                this.article.category_id="";
                this.article.registry_number="";
                this.article.name="";
                this.article.quantity="";
            }).catch((error)=>{
                if(error.response && error.response.status==500){
                    swal({
                        title: "Error!",
                        text: "El numero de registro ya existe!",
                        icon: "error",
                        button: "Intentar de nuevo!",
                    });
                    this.article.registry_number="";
                }
            })
        },
        edit(item){
            this.validationErrors={};
            this.editarActive=true;
            this.article.category_id=item.category_id;
            this.article.registry_number=item.registry_number;
            this.article.name=item.name;
            this.article.quantity=item.quantity;
            this.article.id=item.id;
        },
        returnCreate(){
            this.editarActive=false;
            this.validationErrors={};
            this.article.category_id="";
            this.article.registry_number="";
            this.article.name="";
            this.article.quantity="";
            $('#editModalArticle').modal('hide');
        },
        editArticle(item){
            if (!this.validateForm()) return;
            const params={category_id:item.category_id,registry_number:item.registry_number,name:item.name,quantity:item.quantity}
            axios.put(`/article/${item.id}`,params).then((res)=>{
                this.get();
            })
            this.editarActive=false;
            this.article.category_id="";
            this.article.registry_number="";
            this.article.name="";
            this.article.quantity="";
            $('#editModalArticle').modal('hide');
        },
        deleteArticle(item,index){
             axios.delete(`/article/${item}`).then((res)=>{
                this.get();
            })
        }
    }
}
</script>
