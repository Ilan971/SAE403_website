import { ref, computed, onMounted } from 'vue';
import api from '../services/api';
import { useAuthStore } from '../stores/authStore';

export function useNotifications() {
  const authStore = useAuthStore();
  const notifications = ref([]);
  const readIds = ref(new Set());

  const storageKey = computed(() => {
    const userId = authStore.user?.id || 'guest';
    return `bostocampus_read_notifs_${userId}`;
  });

  const loadReadIds = () => {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey.value) || '[]');
      readIds.value = new Set(Array.isArray(saved) ? saved : []);
    } catch {
      readIds.value = new Set();
    }
  };

  const persistReadIds = () => {
    try {
      localStorage.setItem(storageKey.value, JSON.stringify(Array.from(readIds.value)));
    } catch {
      // Ignore storage quota errors
    }
  };

  const fetchNotifications = async () => {
    loadReadIds();
    try {
      const res = await api.get('/annonces');
      const items = res.data.data || res.data || [];
      notifications.value = items
        .slice()
        .sort((a, b) => new Date(b.datePublication) - new Date(a.datePublication))
        .slice(0, 5)
        .map(a => ({
          id: `annonce-${a.id}`,
          title: a.titre,
          subtitle: a.sae?.titre ? `SAE : ${a.sae.titre}` : a.contenu,
          date: a.datePublication,
          saeId: a.saeId
        }));
    } catch {
      notifications.value = [];
    }
  };

  const isRead = (id) => readIds.value.has(id);

  const unreadCount = computed(() => {
    return notifications.value.filter(n => !readIds.value.has(n.id)).length;
  });

  const markAsRead = (id) => {
    const next = new Set(readIds.value);
    next.add(id);
    readIds.value = next;
    persistReadIds();
  };

  const markAllAsRead = () => {
    const next = new Set(readIds.value);
    notifications.value.forEach(n => next.add(n.id));
    readIds.value = next;
    persistReadIds();
  };

  const formatNotifDate = (dateStr) => {
    if (!dateStr) return '';
    return new Date(dateStr).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' });
  };

  onMounted(() => {
    fetchNotifications();
  });

  return {
    notifications,
    unreadCount,
    isRead,
    markAsRead,
    markAllAsRead,
    formatNotifDate
  };
}
