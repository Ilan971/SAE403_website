<template>
  <div class="min-h-screen bg-[#F6F3EA] text-[#141414] font-sans overflow-x-hidden">
    <!-- Navigation Bar -->
    <nav class="fixed top-0 left-0 right-0 z-50 bg-[#F6F3EA]/95 backdrop-blur-sm border-b-[1.5px] border-[#141414]">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-[74px] flex items-center justify-between gap-4">
        <router-link to="/" class="flex items-center gap-3 min-w-0 group">
          <div class="w-10 h-10 bg-[#141414] text-[#F4C430] rounded-lg border-[1.5px] border-[#141414] flex items-center justify-center font-mono font-semibold text-sm shrink-0 shadow-[2px_2px_0px_#F4C430] group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">
            BC
          </div>
          <div class="min-w-0">
            <span class="font-display text-lg sm:text-xl font-extrabold tracking-tight text-[#141414] block leading-none truncate">
              Bostocampus
            </span>
            <span class="font-mono text-[11px] font-medium text-[#524E46] uppercase tracking-wider hidden sm:block mt-0.5">
              BUT MMI · Archives SAE
            </span>
          </div>
        </router-link>

        <div class="hidden md:flex items-center gap-8 text-sm font-semibold text-[#524E46]">
          <a href="#projets" class="hover:text-[#141414] hover:underline decoration-2 underline-offset-4 decoration-[#F4C430] transition-colors">Projets SAE</a>
          <a href="#formation" class="hover:text-[#141414] hover:underline decoration-2 underline-offset-4 decoration-[#2D6A4F] transition-colors">Formation MMI</a>
          <a href="#campus" class="hover:text-[#141414] hover:underline decoration-2 underline-offset-4 decoration-[#E76F51] transition-colors">Le Campus</a>
        </div>

        <!-- Desktop buttons -->
        <div class="hidden sm:flex items-center gap-3">
          <router-link to="/login" class="neo-btn neo-btn-ghost px-4 py-2 text-sm whitespace-nowrap">
            Connexion
          </router-link>
          <router-link to="/register" class="neo-btn neo-btn-primary px-4 py-2 text-sm whitespace-nowrap">
            S'inscrire
          </router-link>
        </div>

        <!-- Mobile hamburger button -->
        <button
          @click="mobileMenuOpen = !mobileMenuOpen"
          class="sm:hidden flex items-center justify-center w-10 h-10 rounded-lg border-[1.5px] border-[#141414] bg-white text-[#141414] shadow-[2px_2px_0px_#141414] focus:outline-none"
          aria-label="Menu"
        >
          <svg v-if="!mobileMenuOpen" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
          <svg v-else class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <!-- Mobile menu panel -->
      <div v-show="mobileMenuOpen" class="sm:hidden bg-[#F6F3EA] border-t-[1.5px] border-[#141414] px-4 pb-5 pt-3 space-y-2 animate-fade-in">
        <a href="#projets" @click="mobileMenuOpen = false" class="block px-4 py-2.5 text-sm font-bold text-[#141414] hover:bg-[#EFEAD9] rounded-lg">Projets SAE</a>
        <a href="#formation" @click="mobileMenuOpen = false" class="block px-4 py-2.5 text-sm font-bold text-[#141414] hover:bg-[#EFEAD9] rounded-lg">Formation MMI</a>
        <a href="#campus" @click="mobileMenuOpen = false" class="block px-4 py-2.5 text-sm font-bold text-[#141414] hover:bg-[#EFEAD9] rounded-lg">Le Campus</a>
        <div class="border-t-[1.5px] border-[#DCD5C4] pt-3 flex flex-col gap-2.5">
          <router-link to="/login" @click="mobileMenuOpen = false" class="neo-btn neo-btn-ghost w-full py-2.5 text-sm">
            Connexion
          </router-link>
          <router-link to="/register" @click="mobileMenuOpen = false" class="neo-btn neo-btn-primary w-full py-2.5 text-sm">
            S'inscrire
          </router-link>
        </div>
      </div>
    </nav>

    <!-- Hero Section -->
    <section class="relative pt-28 sm:pt-36 pb-20 sm:pb-24 px-4 sm:px-6 bg-studio-dots border-b-[1.5px] border-[#141414]">
      <div class="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <!-- Left Editorial Column -->
        <div class="lg:col-span-7 space-y-7">
          <div class="inline-flex flex-wrap items-center gap-x-2 gap-y-1 bg-[#F4C430] border-[1.5px] border-[#141414] rounded-md px-3.5 py-1.5 font-mono text-xs font-semibold uppercase tracking-wider shadow-[3px_3px_0px_#141414]">
            <span class="whitespace-nowrap">BUT MMI</span>
            <span aria-hidden="true">·</span>
            <span>Métiers du Multimédia & de l'Internet</span>
          </div>

          <h1 class="font-display text-4xl sm:text-6xl lg:text-[64px] font-extrabold leading-[1.04] tracking-tight text-[#141414]">
            Découvrez les
            <span class="inline-block bg-[#F4C430] px-3 py-0.5 border-[1.5px] border-[#141414] rounded-lg shadow-[4px_4px_0px_#141414] -rotate-1 my-1">
              projets SAE
            </span>
            de nos étudiants.
          </h1>

          <p class="text-base sm:text-lg text-[#524E46] leading-relaxed max-w-2xl font-medium">
            Explorez les réalisations concrètes de la formation MMI : développement web, design UX/UI,
            production audiovisuelle, communication digitale et travaux de studio réalisés du semestre 1 au semestre 6.
          </p>

          <div class="flex flex-wrap items-center gap-4 pt-2">
            <a href="#projets" class="neo-btn neo-btn-ink px-7 py-3.5 text-sm sm:text-base">
              Explorer l'archive SAE
              <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
                <path stroke-linecap="round" stroke-linejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </a>
            <a href="#formation" class="neo-btn neo-btn-ghost px-7 py-3.5 text-sm sm:text-base">
              Découvrir la formation
            </a>
          </div>
        </div>

        <!-- Right Studio Specimen Card -->
        <div class="lg:col-span-5">
          <div class="neo-card overflow-hidden">
            <div class="px-5 py-3 bg-[#141414] text-[#F6F3EA] flex items-center justify-between border-b-[1.5px] border-[#141414]">
              <span class="font-mono text-xs font-semibold uppercase tracking-wider">FICHE STUDIO · PROMO 2026</span>
              <span class="font-mono text-xs text-[#F4C430]">IUT MMI</span>
            </div>

            <div class="p-6 space-y-6 bg-white">
              <!-- Key Metrics -->
              <div class="grid grid-cols-3 divide-x-[1.5px] divide-[#141414] border-[1.5px] border-[#141414] rounded-lg overflow-hidden bg-[#F6F3EA]">
                <div class="p-3.5 text-center">
                  <p class="font-mono text-2xl sm:text-3xl font-bold text-[#141414] tabular-nums">{{ saes.length || '—' }}</p>
                  <p class="font-mono text-[11px] text-[#524E46] uppercase mt-1">SAE</p>
                </div>
                <div class="p-3.5 text-center">
                  <p class="font-mono text-2xl sm:text-3xl font-bold text-[#141414] tabular-nums">03</p>
                  <p class="font-mono text-[11px] text-[#524E46] uppercase mt-1">Années</p>
                </div>
                <div class="p-3.5 text-center">
                  <p class="font-mono text-2xl sm:text-3xl font-bold text-[#141414] tabular-nums">06</p>
                  <p class="font-mono text-[11px] text-[#524E46] uppercase mt-1">Semestres</p>
                </div>
              </div>

              <!-- 4 Discipline Swatches -->
              <div class="space-y-2.5">
                <p class="font-mono text-xs uppercase tracking-wider text-[#524E46] font-semibold">Pôles de compétences</p>
                <div class="grid grid-cols-2 gap-2.5">
                  <div class="flex items-center gap-2.5 p-2.5 rounded-lg border-[1.5px] border-[#141414] bg-[#FFF5CF]">
                    <span class="w-2.5 h-2.5 rounded-sm bg-[#F4C430] border border-[#141414] shrink-0"></span>
                    <span class="text-xs font-bold text-[#141414]">Dév. Web</span>
                  </div>
                  <div class="flex items-center gap-2.5 p-2.5 rounded-lg border-[1.5px] border-[#141414] bg-[#FFE5DC]">
                    <span class="w-2.5 h-2.5 rounded-sm bg-[#E76F51] border border-[#141414] shrink-0"></span>
                    <span class="text-xs font-bold text-[#141414]">Design UX/UI</span>
                  </div>
                  <div class="flex items-center gap-2.5 p-2.5 rounded-lg border-[1.5px] border-[#141414] bg-[#D8F3DC]">
                    <span class="w-2.5 h-2.5 rounded-sm bg-[#2D6A4F] border border-[#141414] shrink-0"></span>
                    <span class="text-xs font-bold text-[#141414]">Audiovisuel</span>
                  </div>
                  <div class="flex items-center gap-2.5 p-2.5 rounded-lg border-[1.5px] border-[#141414] bg-[#DBEAFE]">
                    <span class="w-2.5 h-2.5 rounded-sm bg-[#2563EB] border border-[#141414] shrink-0"></span>
                    <span class="text-xs font-bold text-[#141414]">Stratégie Com’</span>
                  </div>
                </div>
              </div>

              <div class="pt-3 border-t border-[#DCD5C4] flex items-center justify-between text-xs">
                <span class="text-[#524E46] font-medium">Portail étudiant, enseignant & admin</span>
                <router-link to="/login" class="font-mono font-semibold text-[#141414] underline decoration-2 decoration-[#E76F51] underline-offset-4 hover:text-[#E76F51]">
                  Accéder →
                </router-link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Projets SAE Section -->
    <section id="projets" class="py-20 sm:py-24 px-4 sm:px-6">
      <div class="max-w-7xl mx-auto">
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 pb-6 border-b-[1.5px] border-[#141414]">
          <div>
            <span class="neo-badge bg-[#EFEAD9] text-[#141414] mb-3">01 · PORTFOLIO PUBLIC</span>
            <h2 class="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#141414]">
              Projets SAE publiés
            </h2>
            <p class="text-[#524E46] mt-3 max-w-2xl text-base font-medium">
              Les Situations d’Apprentissage et d’Évaluation réalisées par nos étudiants tout au long de leur cursus.
            </p>
          </div>
          <div class="font-mono text-xs font-semibold text-[#524E46] bg-white border-[1.5px] border-[#141414] rounded-lg px-3.5 py-2 shadow-[2px_2px_0px_#141414] self-start md:self-auto whitespace-nowrap shrink-0">
            {{ saes.length }} projet{{ saes.length > 1 ? 's' : '' }} en vitrine
          </div>
        </div>

        <!-- Skeletons -->
        <div v-if="isLoading" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          <div v-for="i in 6" :key="i" class="neo-card-flat h-[320px] bg-[#EFEAD9] animate-pulse"></div>
        </div>

        <!-- Grid -->
        <div v-else-if="saes.length > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          <article
            v-for="(sae, index) in saes"
            :key="sae.id"
            class="neo-card neo-interactive overflow-hidden flex flex-col"
          >
            <!-- Graphic Studio Cover (flat tactile color block, zero AI gradient) -->
            <div
              class="h-40 w-full relative p-5 flex flex-col justify-between border-b-[1.5px] border-[#141414] bg-studio-dots"
              :style="{ backgroundColor: coverPalettes[index % coverPalettes.length].bg }"
            >
              <div class="flex items-center justify-between gap-2">
                <span class="neo-badge bg-white text-[#141414]">
                  Semestre {{ sae.semestre }}
                </span>
                <span class="font-mono text-xs font-semibold px-2 py-1 rounded bg-[#141414] text-[#F6F3EA]">
                  {{ sae.anneeUniversitaire }}
                </span>
              </div>
              <div class="flex items-end justify-between">
                <span class="font-display text-5xl font-extrabold leading-none text-[#141414]/20 select-none">
                  S0{{ sae.semestre }}
                </span>
                <span class="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#141414]">
                  #{{ String(sae.id).padStart(3, '0') }}
                </span>
              </div>
            </div>

            <!-- Content -->
            <div class="p-6 flex flex-col flex-1 bg-white">
              <h3 class="font-display text-xl font-bold text-[#141414] leading-snug mb-2.5">
                {{ sae.titre }}
              </h3>
              <p class="text-sm text-[#524E46] line-clamp-2 flex-1 leading-relaxed">
                {{ sae.description || 'Projet réalisé dans le cadre de la formation MMI.' }}
              </p>
              <div class="mt-5 pt-4 border-t border-[#DCD5C4] flex justify-between items-center text-xs">
                <span class="font-mono text-[#524E46] flex items-center gap-1.5 font-medium">
                  <svg class="w-4 h-4 text-[#141414]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  {{ formatDate(sae.dateEcheance) || 'Date à confirmer' }}
                </span>
                <span class="font-mono font-semibold text-[#141414]">BUT MMI</span>
              </div>
            </div>
          </article>
        </div>

        <div v-else class="neo-card-flat p-14 text-center bg-white">
          <p class="font-display text-lg font-bold text-[#141414]">Aucun projet SAE publié pour le moment.</p>
          <p class="text-sm text-[#524E46] mt-1">Les prochaines réalisations étudiantes apparaîtront ici dès leur publication.</p>
        </div>
      </div>
    </section>

    <!-- Formation MMI Section -->
    <section id="formation" class="py-20 sm:py-24 px-4 sm:px-6 bg-[#EFEAD9] border-y-[1.5px] border-[#141414]">
      <div class="max-w-7xl mx-auto">
        <div class="mb-12">
          <span class="neo-badge bg-[#2D6A4F] text-white mb-3">02 · LE CURSUS</span>
          <h2 class="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#141414]">
            BUT MMI en 3 ans
          </h2>
          <p class="text-[#524E46] mt-3 max-w-2xl text-base font-medium">
            Un parcours pluridisciplinaire combinant technique, création visuelle et stratégie numérique.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div
            v-for="(comp, i) in competences"
            :key="i"
            class="neo-card neo-interactive p-6 flex flex-col justify-between gap-6"
          >
            <div>
              <div class="flex items-center justify-between mb-6">
                <div
                  class="w-12 h-12 rounded-lg border-[1.5px] border-[#141414] flex items-center justify-center shadow-[2px_2px_0px_#141414]"
                  :style="{ backgroundColor: comp.swatchBg, color: comp.iconColor }"
                >
                  <component :is="comp.iconComponent" class="w-6 h-6" />
                </div>
                <span class="font-mono text-xs font-semibold text-[#524E46]">0{{ i + 1 }}</span>
              </div>
              <h3 class="font-display text-xl font-bold text-[#141414] mb-2.5">{{ comp.title }}</h3>
              <p class="text-sm text-[#524E46] leading-relaxed">{{ comp.description }}</p>
            </div>
            <div class="pt-4 border-t border-[#DCD5C4] font-mono text-[11px] font-semibold uppercase tracking-wider text-[#524E46]">
              {{ comp.tag }}
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Campus Section -->
    <section id="campus" class="py-20 sm:py-24 px-4 sm:px-6">
      <div class="max-w-7xl mx-auto">
        <div class="neo-card overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          <!-- Left Copy -->
          <div class="lg:col-span-7 p-8 sm:p-12 lg:p-14 flex flex-col justify-center bg-white">
            <span class="neo-badge bg-[#FFE5DC] text-[#141414] w-max mb-4">03 · NOTRE CAMPUS</span>
            <h2 class="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#141414] mb-5">
              Un environnement taillé pour créer, tester et produire.
            </h2>
            <p class="text-[#524E46] leading-relaxed mb-8 text-base">
              Le département MMI dispose d’équipements dédiés : studios audiovisuels, salles informatiques,
              espaces de coworking et laboratoires créatifs. Nos étudiants travaillent en mode agence
              pour mener leurs SAE de l’idée au déploiement.
            </p>

            <div class="grid grid-cols-2 gap-4">
              <div class="p-4 rounded-lg bg-[#F6F3EA] border-[1.5px] border-[#141414]">
                <p class="font-mono text-2xl sm:text-3xl font-bold text-[#141414] tabular-nums">120+</p>
                <p class="text-xs font-semibold text-[#524E46] mt-1">Étudiants par promotion</p>
              </div>
              <div class="p-4 rounded-lg bg-[#F6F3EA] border-[1.5px] border-[#141414]">
                <p class="font-mono text-2xl sm:text-3xl font-bold text-[#141414] tabular-nums">15+</p>
                <p class="text-xs font-semibold text-[#524E46] mt-1">Enseignants spécialisés</p>
              </div>
              <div class="p-4 rounded-lg bg-[#F6F3EA] border-[1.5px] border-[#141414]">
                <p class="font-mono text-2xl sm:text-3xl font-bold text-[#2D6A4F] tabular-nums">92%</p>
                <p class="text-xs font-semibold text-[#524E46] mt-1">Taux d'insertion</p>
              </div>
              <div class="p-4 rounded-lg bg-[#F6F3EA] border-[1.5px] border-[#141414]">
                <p class="font-mono text-2xl sm:text-3xl font-bold text-[#141414] tabular-nums">06</p>
                <p class="text-xs font-semibold text-[#524E46] mt-1">Semestres de formation</p>
              </div>
            </div>
          </div>

          <!-- Right Poster Block -->
          <div class="lg:col-span-5 bg-[#141414] text-[#F6F3EA] p-8 sm:p-12 flex flex-col justify-between border-t-[1.5px] lg:border-t-0 lg:border-l-[1.5px] border-[#141414]">
            <div class="flex items-center justify-between font-mono text-xs text-[#DCD5C4]">
              <span>IUT · DÉPARTEMENT MMI</span>
              <span class="px-2 py-0.5 rounded bg-[#F4C430] text-[#141414] font-semibold">B.U.T</span>
            </div>

            <div class="my-10 space-y-5">
              <div class="w-16 h-16 rounded-xl bg-[#F4C430] text-[#141414] border-[1.5px] border-[#F6F3EA] flex items-center justify-center shadow-[4px_4px_0px_#E76F51]">
                <svg class="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 class="font-display text-3xl font-extrabold leading-tight">
                Métiers du Multimédia et de l'Internet
              </h3>
              <p class="text-sm text-[#DCD5C4] leading-relaxed">
                Connectez-vous à Bostocampus pour gérer vos rendus, consulter les consignes, suivre vos évaluations et publier vos meilleurs projets.
              </p>
            </div>

            <div class="flex flex-wrap gap-3">
              <router-link to="/register" class="neo-btn neo-btn-primary px-5 py-2.5 text-sm">
                Créer mon compte →
              </router-link>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer class="py-10 px-4 sm:px-6 bg-[#EFEAD9] border-t-[1.5px] border-[#141414]">
      <div class="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div class="flex items-center gap-3">
          <div class="w-8 h-8 bg-[#141414] text-[#F4C430] rounded-md flex items-center justify-center font-mono text-xs font-bold">
            BC
          </div>
          <span class="font-mono text-xs font-semibold text-[#141414]">
            Bostocampus © {{ new Date().getFullYear() }} · Département BUT MMI
          </span>
        </div>
        <div class="flex flex-wrap items-center gap-6 text-sm font-semibold text-[#524E46]">
          <router-link to="/login" class="hover:text-[#141414] transition-colors">Connexion</router-link>
          <a href="#projets" class="hover:text-[#141414] transition-colors">Projets</a>
          <a href="#formation" class="hover:text-[#141414] transition-colors">Formation</a>
          <a href="#campus" class="hover:text-[#141414] transition-colors">Campus</a>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { ref, onMounted, h } from 'vue';
import axios from 'axios';

const saes = ref([]);
const isLoading = ref(true);
const mobileMenuOpen = ref(false);

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

const coverPalettes = [
  { bg: '#F4C430' },
  { bg: '#95D5B2' },
  { bg: '#F4A261' },
  { bg: '#BFDBFE' },
  { bg: '#DDD6FE' },
  { bg: '#FDE68A' },
];

// Simple icon components
const CodeIcon = { render: () => h('svg', { fill: 'none', viewBox: '0 0 24 24', stroke: 'currentColor', class: 'w-6 h-6' }, [h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-width': '2', d: 'M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4' })]) };
const PaletteIcon = { render: () => h('svg', { fill: 'none', viewBox: '0 0 24 24', stroke: 'currentColor', class: 'w-6 h-6' }, [h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-width': '2', d: 'M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01' })]) };
const VideoIcon = { render: () => h('svg', { fill: 'none', viewBox: '0 0 24 24', stroke: 'currentColor', class: 'w-6 h-6' }, [h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-width': '2', d: 'M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z' })]) };
const MegaphoneIcon = { render: () => h('svg', { fill: 'none', viewBox: '0 0 24 24', stroke: 'currentColor', class: 'w-6 h-6' }, [h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-width': '2', d: 'M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z' })]) };

const competences = [
  { title: 'Développement Web', description: 'HTML, CSS, JavaScript, frameworks modernes (Vue.js, React), bases de données et API.', swatchBg: '#F4C430', iconColor: '#141414', tag: 'FRONT · BACK · API', iconComponent: CodeIcon },
  { title: 'Design UX/UI', description: 'Conception centrée utilisateur, prototypage, identité visuelle et design d\'interfaces.', swatchBg: '#E76F51', iconColor: '#FFFFFF', tag: 'FIGMA · BRANDING', iconComponent: PaletteIcon },
  { title: 'Audiovisuel', description: 'Production vidéo, montage, motion design, photographie et post-production.', swatchBg: '#2D6A4F', iconColor: '#FFFFFF', tag: 'STUDIO · MOTION', iconComponent: VideoIcon },
  { title: 'Communication', description: 'Stratégie digitale, réseaux sociaux, rédaction web et marketing de contenu.', swatchBg: '#2563EB', iconColor: '#FFFFFF', tag: 'ÉDITO · STRATÉGIE', iconComponent: MegaphoneIcon },
];

const formatDate = (dateString) => {
  if (!dateString) return '';
  return new Date(dateString).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' });
};

const mockSaes = [
  { id: 1, titre: 'Refonte de site web vitrine', description: 'Création d\'un site web responsive pour une entreprise locale avec intégration de maquettes Figma et développement sous Vue.js.', semestre: 1, anneeUniversitaire: '2025-2026', dateEcheance: '2025-11-15' },
  { id: 2, titre: 'Campagne de communication digitale', description: 'Élaboration d\'une stratégie Social Media complète, création de visuels et planning éditorial pour un événement culturel.', semestre: 2, anneeUniversitaire: '2025-2026', dateEcheance: '2026-03-20' },
  { id: 3, titre: 'Court-métrage publicitaire', description: 'Scénarisation, tournage et montage d\'une vidéo promotionnelle de 2 minutes pour un produit innovant avec effets visuels.', semestre: 3, anneeUniversitaire: '2026-2027', dateEcheance: '2026-10-10' }
];

onMounted(async () => {
  try {
    const response = await axios.get(`${API_BASE}/sae/public`);
    saes.value = response.data || [];

    if (saes.value.length === 0) {
      saes.value = mockSaes;
    }
  } catch (error) {
    console.error('Erreur chargement SAE publiques:', error);
    saes.value = mockSaes;
  } finally {
    isLoading.value = false;
  }
});
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
