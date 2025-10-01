import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useUsersStore = defineStore('menu',  {
    state: () => {

        const users ={
            0:{
                name: 'sam doe',
                email: 'sam@example.com',
                phone: 254712345678,
                deliveryAddress: '170, Madaraka',
                password: 'sam`1234',
                userType: 'admin',
                activeAccount: true
            },
            1:{
                name: 'john doe',
                email: 'john@example.com',
                phone: 254712345678,
                deliveryAddress: '150, Madaraka',
                password: 'David1234',
                userType: 'customer',
                activeAccount: true
            },
             2:{
                name: 'mike walker',
                email: 'mike@example.com',
                phone: 254712345876,
                deliveryAddress: '145, Madaraka',
                password: 'mike1234',
                userType: 'admin',
                activeAccount: true
            },
            3:{
                name: 'harry handson',
                email: 'harry@example.com',
                phone: 254712348765,
                deliveryAddress: '67, Madaraka',
                password: 'harry',
                userType: 'customer',
                activeAccount: false
            },
            4:{
                name: 'david poll',
                email: 'david@example.com',
                phone: 254724682468,
                deliveryAddress: '150, Madaraka',
                password: 'davidp1112',
                userType: 'admin',
                activeAccount: true
            },
        }

      
        return {users}
    },
    actions:{
         
    }
})