<template>
    <div class="col-md-12 mt-4">
        <div class="card">
            <div class="card-header">Reporte</div>
            <div class="card-body">
                <h4>Reportes</h4>
                <input type="datetime-local" v-model="date1" class="form-control d-inline-block w-auto mr-2">
                <input type="datetime-local" v-model="date2" class="form-control d-inline-block w-auto mr-2">
                <button class="btn btn-info" @click="filter">Filtrar</button>
                <table id="tableReport" class="table table-bordered table-responsive mt-4">
                    <thead>
                        <tr>
                            <th>Id</th>
                            <th>Nombre categoria</th>
                            <th>Numero de registro</th>
                            <th>Nombre</th>
                            <th>Cantidad</th>
                            <th>Fecha creado</th>
                            <th>Fecha actualizado</th>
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
                        </tr>
                    </tbody>
                </table>
        </div>
    </div>
    </div>
</template>
<script>
export default {
    data(){
        return{
            articles:[],
            date1:'',
            date2:''
        }
    },
    methods:{
        filter(){
            const params={
                params:{
                    dateStart: this.date1 ? this.date1.replace('T', ' ') : '',
                    dateEnd: this.date2 ? this.date2.replace('T', ' ') : ''
                }
            }
            axios.get('/filter',params).then((res)=>{
                this.articles=res.data;
                $('#tableReport').DataTable().destroy();
                $(document).ready( function () {
                    $('#tableReport').DataTable();
                });
            })

        }
    }
}
</script>
