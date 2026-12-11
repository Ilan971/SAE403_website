<template>
  <div class="min-h-screen bg-[#F6F3EA] bg-studio-dots flex flex-col justify-center py-10 px-4 sm:px-6 lg:px-8 relative">
    <!-- Bouton retour -->
    <router-link
      to="/"
      class="absolute top-6 left-6 z-20 neo-btn neo-btn-ghost px-3.5 py-2 text-xs font-mono uppercase tracking-wider"
    >
      <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
        <path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7" />
      </svg>
      <span>Accueil</span>
    </router-link>

    <div class="sm:mx-auto sm:w-full sm:max-w-[440px] relative z-10 animate-fade-in">
      <!-- Brand Header -->
      <div class="flex flex-col items-center text-center mb-7">
        <div class="w-12 h-12 bg-[#141414] text-[#F4C430] rounded-xl border-[1.5px] border-[#141414] flex items-center justify-center font-mono font-bold text-base shadow-[3px_3px_0px_#F4C430] mb-4">
          BC
        </div>
        <h1 class="font-display text-3xl font-extrabold text-[#141414] tracking-tight">
          Connexion à Bostocampus
        </h1>
        <p class="mt-1.5 text-sm font-medium text-[#524E46]">
          Accédez à votre espace étudiant, enseignant ou admin.
        </p>
      </div>

      <!-- Tactile Auth Card -->
      <div class="neo-card overflow-hidden">
        <div class="h-2.5 bg-[#F4C430] border-b-[1.5px] border-[#141414]"></div>

        <div class="p-6 sm:p-8 bg-white">
          <form class="space-y-5" @submit.prevent="handleLogin">
            <div>
              <label for="email" class="block font-mono text-xs font-semibold uppercase tracking-wider text-[#141414] mb-2">
                Adresse Email
              </label>
              <div class="relative">
                <div class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#524E46]">
                  <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                  </svg>
                </div>
                <input
                  id="email"
                  v-model="email"
                  type="email"
                  required
                  class="neo-input block w-full py-3 pl-10 pr-4 text-sm font-medium"
                  placeholder="etudiant@ecole.fr"
                />
              </div>
            </div>

            <div>
              <label for="password" class="block font-mono text-xs font-semibold uppercase tracking-wider text-[#141414] mb-2">
                Mot de passe
              </label>
              <div class="relative">
                <div class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#524E46]">
                  <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
                <input
                  id="password"
                  v-model="password"
                  type="password"
                  required
                  class="neo-input block w-full py-3 pl-10 pr-4 text-sm font-medium"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <div v-if="errorMsg" class="text-sm font-semibold text-[#9B2226] bg-[#FFE5DC] p-3.5 rounded-lg border-[1.5px] border-[#141414] flex items-center gap-2.5">
              <svg class="h-5 w-5 text-[#E76F51] shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>{{ errorMsg }}</span>
            </div>

            <button
              type="submit"
              :disabled="isLoading"
              class="neo-btn neo-btn-primary w-full py-3 text-sm"
            >
              {{ isLoading ? 'Connexion en cours...' : 'Se connecter →' }}
            </button>
          </form>

          <div class="mt-7 pt-6 border-t border-[#DCD5C4] space-y-4">
            <p class="text-center font-mono text-xs text-[#524E46] uppercase tracking-wider">
              Nouveau futur élève ?
            </p>
            <router-link to="/register" class="neo-btn neo-btn-ghost w-full py-2.5 text-sm">
              Créer un compte étudiant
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
import { useAuthStore } from '../stores/authStore';

const router = useRouter();
const authStore = useAuthStore();

const email = ref('');
const password = ref('');
const isLoading = ref(false);
const errorMsg = ref('');

const handleLogin = async () => {
    isLoading.value = true;
    errorMsg.value = '';
    
    try {
        const success = await authStore.login(email.value, password.value);
        if (success) {
            const role = authStore.user?.role;
            if (role === 'ROLE_PROF') {
                router.push('/teacher/dashboard');
            } else if (role === 'ROLE_USER') {
                router.push('/student/dashboard');
            } else {
                router.push('/admin/dashboard');
            }
        }
    } catch (error) {
        errorMsg.value = error.response?.data?.message || 'Erreur de connexion';
    } finally {
        isLoading.value = false;
    }
};
</script>
