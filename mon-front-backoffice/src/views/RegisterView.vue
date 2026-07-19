<template>
  <div class="min-h-screen bg-white flex flex-col justify-center py-6 sm:px-6 lg:px-8 relative overflow-hidden">
    <!-- Ambient glow (même style que la homepage) -->
    <div class="absolute top-[-20%] left-[-10%] w-[800px] h-[800px] bg-blue-100/60 blur-[150px] rounded-full pointer-events-none"></div>
    <div class="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-blue-50/80 blur-[150px] rounded-full pointer-events-none"></div>
    <div class="absolute top-[40%] right-[30%] w-[400px] h-[400px] bg-blue-100/40 blur-[120px] rounded-full pointer-events-none"></div>

    <!-- Bouton retour -->
    <router-link to="/" class="absolute top-6 left-6 z-20 flex items-center gap-2 text-gray-500 hover:text-gray-900 transition-colors group">
      <div class="w-10 h-10 rounded-full bg-blue-50 border border-blue-200 flex items-center justify-center group-hover:bg-blue-100 group-hover:border-blue-300 transition-all">
        <svg class="w-5 h-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/></svg>
      </div>
      <span class="text-sm font-medium hidden sm:inline">Accueil</span>
    </router-link>

    <div class="sm:mx-auto sm:w-full sm:max-w-md relative z-10 flex flex-col items-center">
      <div class="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/30 mb-4">
        <svg class="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
        </svg>
      </div>
      <h2 class="mt-1 text-center text-3xl font-extrabold text-gray-900 tracking-tight">
        Rejoindre <span class="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-blue-500 to-blue-700">Bostocampus</span>
      </h2>
      <p class="mt-2 text-center text-sm font-medium text-gray-500">
        Inscrivez-vous en tant qu'étudiant pour commencer
      </p>
    </div>

    <div class="mt-6 sm:mx-auto sm:w-full sm:max-w-[480px] relative z-10">
      <div class="bg-gray-50/90 backdrop-blur-xl py-7 px-6 shadow-[0_8px_40px_-4px_rgba(59,130,246,0.20),0_12px_40px_-5px_rgba(0,0,0,0.40)] rounded-3xl sm:px-10 border border-blue-100">
        <form class="space-y-5" @submit.prevent="handleRegister">
          
          <div class="grid grid-cols-2 gap-4">
            <div>
              <label for="prenom" class="block text-sm font-bold text-gray-700">Prénom</label>
              <div class="mt-2">
                <input id="prenom" v-model="formData.prenom" type="text" required class="block w-full rounded-xl border-0 py-3 px-4 bg-gray-50 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-200 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-blue-500 sm:text-sm transition-all" placeholder="Jean" />
              </div>
            </div>
            <div>
              <label for="nom" class="block text-sm font-bold text-gray-700">Nom</label>
              <div class="mt-2">
                <input id="nom" v-model="formData.nom" type="text" required class="block w-full rounded-xl border-0 py-3 px-4 bg-gray-50 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-200 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-blue-500 sm:text-sm transition-all" placeholder="Dupont" />
              </div>
            </div>
          </div>

          <div>
            <label for="email" class="block text-sm font-bold text-gray-700">Adresse Email</label>
            <div class="mt-2 relative">
              <div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <svg class="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" /></svg>
              </div>
              <input id="email" v-model="formData.email" type="email" required class="block w-full rounded-xl border-0 py-3.5 pl-11 bg-gray-50 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-200 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-blue-500 sm:text-sm transition-all" placeholder="etudiant@ecole.fr" />
            </div>
          </div>

          <div>
            <label for="password" class="block text-sm font-bold text-gray-700">Mot de passe</label>
            <div class="mt-2 relative">
              <div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <svg class="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
              </div>
              <input id="password" v-model="formData.password" type="password" required class="block w-full rounded-xl border-0 py-3.5 pl-11 bg-gray-50 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-200 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-blue-500 sm:text-sm transition-all" placeholder="••••••••" />
            </div>
          </div>

          <div v-if="errorMsg" class="text-sm font-bold text-red-600 bg-red-50 p-4 rounded-xl border border-red-200 flex items-center">
            <svg class="h-5 w-5 mr-3 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            {{ errorMsg }}
          </div>

          <div>
            <button 
              type="submit" 
              :disabled="isLoading"
              class="flex w-full justify-center rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 px-3 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-500/30 hover:from-blue-500 hover:to-blue-600 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 transition-all disabled:opacity-50"
            >
              {{ isLoading ? 'Création...' : 'Créer mon compte étudiant' }}
            </button>
          </div>
        </form>

        <div class="mt-6">
          <div class="relative">
            <div class="absolute inset-0 flex items-center">
              <div class="w-full border-t border-gray-200"></div>
            </div>
            <div class="relative flex justify-center text-sm">
              <span class="bg-white px-4 text-gray-500 font-medium">Déjà un compte ?</span>
            </div>
          </div>

          <div class="mt-6">
            <router-link to="/login" class="flex w-full justify-center rounded-xl border-2 border-blue-500/40 bg-blue-50 px-3 py-3 text-sm font-bold text-blue-600 hover:bg-blue-100 hover:text-blue-700 hover:border-blue-500 hover:-translate-y-0.5 transition-all">
              Retourner à la connexion
            </router-link>
          </div>
        </div>

      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import api from '../services/api';
import { toast } from 'vue3-toastify';

const router = useRouter();

const formData = ref({
    nom: '',
    prenom: '',
    email: '',
    password: ''
});

const isLoading = ref(false);
const errorMsg = ref('');

const handleRegister = async () => {
    isLoading.value = true;
    errorMsg.value = '';
    
    try {
        await api.post('/register', formData.value);
        toast.success("Compte étudiant créé avec succès ! Connectez-vous.");
        router.push('/login');
    } catch (error) {
        errorMsg.value = error.response?.data?.message || 'Erreur lors de l\'inscription';
    } finally {
        isLoading.value = false;
    }
};
</script>
