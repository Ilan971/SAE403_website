<template>
  <div class="flex h-screen bg-[#F6F3EA] font-sans text-[#141414] relative overflow-hidden">
    <!-- Mobile Backdrop -->
    <div
      v-if="mobileSidebarOpen"
      @click="mobileSidebarOpen = false"
      class="fixed inset-0 bg-[#141414]/40 z-30 lg:hidden"
    ></div>

    <!-- Sidebar Étudiant -->
    <aside
      class="fixed lg:static inset-y-0 left-0 w-[272px] bg-[#EFEAD9] flex flex-col border-r-[1.5px] border-[#141414] z-40 transition-transform duration-200 shrink-0"
      :class="mobileSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'"
    >
      <!-- Brand -->
      <div class="px-6 py-6 flex items-center justify-between border-b-[1.5px] border-[#141414]">
        <router-link to="/student/dashboard" class="flex items-center gap-3 min-w-0">
          <div class="w-10 h-10 bg-[#E76F51] text-white rounded-lg border-[1.5px] border-[#141414] flex items-center justify-center font-mono font-bold text-sm shadow-[2px_2px_0px_#141414] shrink-0">
            BC
          </div>
          <div class="min-w-0">
            <h1 class="font-display text-base font-extrabold text-[#141414] leading-none truncate">
              Bostocampus
            </h1>
            <span class="inline-block mt-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded bg-[#E76F51] text-white border border-[#141414]">
              Étudiant MMI
            </span>
          </div>
        </router-link>
        <button @click="mobileSidebarOpen = false" class="lg:hidden p-1.5 rounded-md border border-[#141414] bg-white text-[#141414]" aria-label="Fermer le menu">
          <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <!-- Navigation -->
      <nav class="flex-1 py-6 px-4 space-y-1.5 overflow-y-auto">
        <p class="px-3 mb-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#787268]">
          Mon Parcours
        </p>

        <router-link
          to="/student/dashboard"
          @click="mobileSidebarOpen = false"
          class="flex items-center px-3.5 py-2.5 rounded-lg text-sm font-semibold text-[#524E46] hover:text-[#141414] hover:bg-white/70 border-[1.5px] border-transparent transition-all"
          :class="{ '!text-[#141414] !bg-[#FFE5DC] !border-[#141414] shadow-[2px_2px_0px_#141414] !font-bold': $route.path === '/student/dashboard' }"
        >
          <svg class="h-5 w-5 mr-3 stroke-current shrink-0" fill="none" viewBox="0 0 24 24" stroke-width="1.8">
            <path stroke-linecap="round" stroke-linejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
          </svg>
          <span>Tableau de bord</span>
        </router-link>

        <router-link
          to="/student/sae/rendues"
          @click="mobileSidebarOpen = false"
          class="flex items-center px-3.5 py-2.5 rounded-lg text-sm font-semibold text-[#524E46] hover:text-[#141414] hover:bg-white/70 border-[1.5px] border-transparent transition-all"
          :class="{ '!text-[#141414] !bg-[#FFE5DC] !border-[#141414] shadow-[2px_2px_0px_#141414] !font-bold': $route.path === '/student/sae/rendues' }"
        >
          <svg class="h-5 w-5 mr-3 stroke-current shrink-0" fill="none" viewBox="0 0 24 24" stroke-width="1.8">
            <path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>SAE Rendues</span>
        </router-link>

        <router-link
          to="/student/sae/a-venir"
          @click="mobileSidebarOpen = false"
          class="flex items-center px-3.5 py-2.5 rounded-lg text-sm font-semibold text-[#524E46] hover:text-[#141414] hover:bg-white/70 border-[1.5px] border-transparent transition-all"
          :class="{ '!text-[#141414] !bg-[#FFE5DC] !border-[#141414] shadow-[2px_2px_0px_#141414] !font-bold': $route.path === '/student/sae/a-venir' }"
        >
          <svg class="h-5 w-5 mr-3 stroke-current shrink-0" fill="none" viewBox="0 0 24 24" stroke-width="1.8">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>SAE À venir</span>
        </router-link>

        <router-link
          to="/student/sae/en-correction"
          @click="mobileSidebarOpen = false"
          class="flex items-center px-3.5 py-2.5 rounded-lg text-sm font-semibold text-[#524E46] hover:text-[#141414] hover:bg-white/70 border-[1.5px] border-transparent transition-all"
          :class="{ '!text-[#141414] !bg-[#FFE5DC] !border-[#141414] shadow-[2px_2px_0px_#141414] !font-bold': $route.path === '/student/sae/en-correction' }"
        >
          <svg class="h-5 w-5 mr-3 stroke-current shrink-0" fill="none" viewBox="0 0 24 24" stroke-width="1.8">
            <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
          </svg>
          <span>SAE En correction</span>
        </router-link>

        <router-link
          to="/student/notes"
          @click="mobileSidebarOpen = false"
          class="flex items-center px-3.5 py-2.5 rounded-lg text-sm font-semibold text-[#524E46] hover:text-[#141414] hover:bg-white/70 border-[1.5px] border-transparent transition-all"
          :class="{ '!text-[#141414] !bg-[#FFE5DC] !border-[#141414] shadow-[2px_2px_0px_#141414] !font-bold': $route.path === '/student/notes' }"
        >
          <svg class="h-5 w-5 mr-3 stroke-current shrink-0" fill="none" viewBox="0 0 24 24" stroke-width="1.8">
            <path stroke-linecap="round" stroke-linejoin="round" d="M11.35 3.836c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75 2.25 2.25 0 0 0-.1-.664m-5.8 0A2.251 2.251 0 0 1 13.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m8.9-4.414c.376.023.75.05 1.124.08 1.131.094 1.976 1.057 1.976 2.192V16.5A2.25 2.25 0 0 1 18 18.75h-2.25m-7.5-10.5H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V18.75m-7.5-10.5h6.375c.621 0 1.125.504 1.125 1.125v9.375m-8.25-3 1.5 1.5 3-3.75" />
          </svg>
          <span>Mes Notes</span>
        </router-link>

        <router-link
          to="/student/annonces"
          @click="mobileSidebarOpen = false"
          class="flex items-center px-3.5 py-2.5 rounded-lg text-sm font-semibold text-[#524E46] hover:text-[#141414] hover:bg-white/70 border-[1.5px] border-transparent transition-all"
          :class="{ '!text-[#141414] !bg-[#FFE5DC] !border-[#141414] shadow-[2px_2px_0px_#141414] !font-bold': $route.path === '/student/annonces' }"
        >
          <svg class="h-5 w-5 mr-3 stroke-current shrink-0" fill="none" viewBox="0 0 24 24" stroke-width="1.8">
            <path stroke-linecap="round" stroke-linejoin="round" d="M10.34 15.84c-.688-.06-1.386-.09-2.09-.09H7.5a4.5 4.5 0 110-9h.75c.704 0 1.402-.03 2.09-.09m0 9.18c.253.962.584 1.892.985 2.783.247.55.06 1.21-.463 1.511l-.657.38c-.551.318-1.26.117-1.527-.461a20.845 20.845 0 01-1.44-4.282m3.102.069a18.03 18.03 0 01-.59-4.59c0-1.586.205-3.124.59-4.59m0 9.18a23.848 23.848 0 018.835 2.535M10.34 6.66a23.847 23.847 0 008.835-2.535m0 0A23.74 23.74 0 0018.795 3m.38 1.125a23.91 23.91 0 011.014 5.395m-1.014-5.395c-.326 1.483-.518 3.031-.518 4.62 0 1.589.192 3.137.518 4.62m0 0c.256 1.168.59 2.302 1.014 3.395m-1.014-3.395c-.326-1.483-.518-3.031-.518-4.62m0 0H21" />
          </svg>
          <span>Annonces</span>
        </router-link>
      </nav>

      <!-- Bottom Actions -->
      <div class="p-4 border-t-[1.5px] border-[#141414] space-y-1.5">
        <router-link
          to="/student/profil"
          @click="mobileSidebarOpen = false"
          class="flex items-center px-3.5 py-2.5 rounded-lg text-sm font-semibold text-[#524E46] hover:text-[#141414] hover:bg-white/70 border-[1.5px] border-transparent transition-all"
          :class="{ '!text-[#141414] !bg-[#FFE5DC] !border-[#141414] shadow-[2px_2px_0px_#141414] !font-bold': $route.path === '/student/profil' }"
        >
          <svg class="h-5 w-5 mr-3 stroke-current shrink-0" fill="none" viewBox="0 0 24 24" stroke-width="1.8">
            <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
          </svg>
          <span>Mon profil</span>
        </router-link>

        <button
          @click="showLogoutModal = true"
          class="w-full flex items-center px-3.5 py-2.5 rounded-lg text-sm font-semibold text-[#9B2226] hover:bg-[#FFE5DC] border-[1.5px] border-transparent hover:border-[#141414] transition-all cursor-pointer"
        >
          <svg class="h-5 w-5 mr-3 stroke-current shrink-0" fill="none" viewBox="0 0 24 24" stroke-width="1.8">
            <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15m3 0l3-3m0 0l-3-3m3 3H9" />
          </svg>
          <span>Déconnexion</span>
        </button>
      </div>
    </aside>

    <!-- Zone Contenu Principale -->
    <main class="flex-1 flex flex-col overflow-hidden min-w-0">
      <!-- Topbar -->
      <header class="h-[72px] bg-[#F6F3EA] flex items-center justify-between gap-4 px-4 sm:px-8 shrink-0 border-b-[1.5px] border-[#141414] z-20">
        <div class="flex items-center gap-3 flex-1 max-w-md">
          <button
            @click="mobileSidebarOpen = true"
            class="lg:hidden p-2 rounded-lg border-[1.5px] border-[#141414] bg-white text-[#141414] shadow-[2px_2px_0px_#141414]"
            aria-label="Ouvrir le menu"
          >
            <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          <div class="relative flex-1">
            <svg class="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#524E46] pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              v-model="globalSearch"
              @keyup.enter="handleSearch"
              placeholder="Recherche rapide..."
              class="neo-input w-full text-sm pl-10 pr-4 py-2 font-medium"
            />
          </div>
        </div>

        <!-- Profil & Notifs -->
        <div class="flex items-center gap-3 sm:gap-4 shrink-0">
          <!-- Notification Bell -->
          <div class="relative">
            <button
              @click="showNotifs = !showNotifs"
              class="relative w-10 h-10 rounded-lg border-[1.5px] border-[#141414] bg-white hover:bg-[#EFEAD9] flex items-center justify-center text-[#141414] shadow-[2px_2px_0px_#141414] transition-colors cursor-pointer"
              aria-label="Notifications"
            >
              <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
              <span
                v-if="unreadCount > 0"
                class="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-md bg-[#E76F51] border border-[#141414] font-mono text-[10px] font-bold text-white"
              >
                {{ unreadCount }}
              </span>
            </button>

            <!-- Dropdown Notifications -->
            <div v-show="showNotifs" class="neo-card absolute right-0 mt-3 w-80 py-2 z-50 animate-fade-in">
              <div class="px-4 py-2.5 border-b border-[#DCD5C4] flex items-center justify-between">
                <h3 class="font-display text-sm font-bold text-[#141414]">Vos Notifications</h3>
                <span class="font-mono text-[10px] font-semibold uppercase text-[#E76F51]">
                  {{ unreadCount > 0 ? `${unreadCount} nouvelle${unreadCount > 1 ? 's' : ''}` : 'Tout lu' }}
                </span>
              </div>
              <div v-if="notifications.length > 0" class="max-h-64 overflow-y-auto divide-y divide-[#DCD5C4]">
                <button
                  v-for="notif in notifications"
                  :key="notif.id"
                  @click="openNotif(notif)"
                  class="w-full text-left px-4 py-3 hover:bg-[#F6F3EA] transition-colors cursor-pointer flex items-start gap-2.5"
                >
                  <span
                    class="w-2 h-2 rounded-full mt-1.5 shrink-0"
                    :class="isRead(notif.id) ? 'bg-transparent' : 'bg-[#E76F51]'"
                  ></span>
                  <div class="min-w-0">
                    <p class="text-xs text-[#141414] truncate" :class="isRead(notif.id) ? 'font-medium text-[#524E46]' : 'font-bold'">
                      {{ notif.title }}
                    </p>
                    <p class="text-[11px] text-[#524E46] truncate mt-0.5">{{ notif.subtitle }}</p>
                    <span class="font-mono text-[10px] text-[#787268] mt-1 block">{{ formatNotifDate(notif.date) }}</span>
                  </div>
                </button>
              </div>
              <div v-else class="px-4 py-5 text-center text-xs text-[#787268]">
                Aucune notification récente.
              </div>
              <div class="px-4 py-2 text-center border-t border-[#DCD5C4]">
                <button
                  @click="handleMarkAllRead"
                  class="font-mono text-xs text-[#141414] underline decoration-[#E76F51] decoration-2 underline-offset-4 font-semibold cursor-pointer"
                >
                  Tout marquer comme lu
                </button>
              </div>
            </div>
          </div>

          <!-- Profile Info -->
          <button
            @click="router.push('/student/profil')"
            class="flex items-center gap-2.5 cursor-pointer bg-white hover:bg-[#EFEAD9] pl-1.5 pr-3 py-1.5 rounded-lg border-[1.5px] border-[#141414] shadow-[2px_2px_0px_#141414] transition-colors"
          >
            <div class="h-7 w-7 rounded-md bg-[#E76F51] border border-[#141414] flex items-center justify-center font-mono text-xs font-bold text-white">
              {{ initials }}
            </div>
            <div class="hidden sm:block text-left">
              <p class="text-xs font-bold text-[#141414] leading-none">
                {{ authStore.user?.prenom || 'Élève' }} {{ authStore.user?.nom || '' }}
              </p>
              <p class="font-mono text-[10px] text-[#E76F51] font-semibold mt-0.5">Étudiant</p>
            </div>
          </button>
        </div>
      </header>

      <!-- Vue Enfant Étudiant -->
      <div class="flex-1 overflow-x-hidden overflow-y-auto w-full h-full p-5 sm:p-8">
        <div class="w-full max-w-[1360px] mx-auto animate-fade-in">
          <router-view />
        </div>
      </div>
    </main>

    <!-- Logout Modal -->
    <Teleport to="body">
      <div v-if="showLogoutModal" class="relative z-[100]" aria-labelledby="modal-title" role="dialog" aria-modal="true">
        <div class="fixed inset-0 bg-[#141414]/50 transition-opacity"></div>
        <div class="fixed inset-0 z-10 w-screen overflow-y-auto">
          <div class="flex min-h-full items-center justify-center p-4 text-center">
            <div class="neo-card overflow-hidden text-left w-full max-w-sm flex flex-col bg-white">
              <div class="p-6 text-center space-y-4">
                <div class="h-12 w-12 mx-auto rounded-lg bg-[#FFE5DC] border-[1.5px] border-[#141414] flex items-center justify-center shadow-[2px_2px_0px_#141414]">
                  <svg class="h-6 w-6 text-[#E76F51]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                  </svg>
                </div>
                <div>
                  <h3 class="font-display text-xl font-bold text-[#141414]" id="modal-title">Déconnexion</h3>
                  <p class="text-sm text-[#524E46] mt-1.5">Êtes-vous sûr de vouloir vous déconnecter de votre compte Étudiant ?</p>
                </div>
              </div>
              <div class="bg-[#EFEAD9] px-6 py-4 flex gap-3 border-t-[1.5px] border-[#141414]">
                <button @click="showLogoutModal = false" class="neo-btn neo-btn-ghost flex-1 py-2.5 text-sm">Annuler</button>
                <button @click="confirmLogout" class="neo-btn neo-btn-coral flex-1 py-2.5 text-sm">Se déconnecter</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue';
import { useAuthStore } from '../stores/authStore';
import { useRouter } from 'vue-router';
import { useNotifications } from '../composables/useNotifications';

const authStore = useAuthStore();
const router = useRouter();
const { notifications, unreadCount, isRead, markAsRead, markAllAsRead, formatNotifDate } = useNotifications();

const globalSearch = ref('');
const showNotifs = ref(false);
const showLogoutModal = ref(false);
const mobileSidebarOpen = ref(false);

const initials = computed(() => {
  const p = authStore.user?.prenom?.[0] || '';
  const n = authStore.user?.nom?.[0] || '';
  return (p + n).toUpperCase() || 'ET';
});

const openNotif = (notif) => {
  markAsRead(notif.id);
  showNotifs.value = false;
  router.push(notif.saeId ? `/student/sae-detail/${notif.saeId}` : '/student/annonces');
};

const handleMarkAllRead = () => {
  markAllAsRead();
  showNotifs.value = false;
};

const handleSearch = () => {
  if (globalSearch.value.trim()) {
    router.push({ path: '/student/sae/toutes', query: { q: globalSearch.value.trim() } });
    globalSearch.value = '';
  }
};

const confirmLogout = () => {
  showLogoutModal.value = false;
  authStore.logout();
  router.push('/login');
};
</script>
