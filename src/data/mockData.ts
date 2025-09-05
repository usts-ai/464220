export interface User {
  id: string;
  name: string;
  role: string;
  avatar?: string;
}

export interface AlertNotification {
  id: string;
  type: 'info' | 'success' | 'warning' | 'error';
  title: string;
  message: string;
  time: string;
  read: boolean;
}

export interface MaintenanceTask {
  id: string;
  title: string;
  description: string;
  dueDate: string;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
}

export interface MillUsageData {
  date: string;
  hoursUsed: number;
  grainProcessed: number;
  efficiency: number;
  grainType: string;
}

// Données d'utilisateur simulées
export const currentUser: User = {
  id: 'user1',
  name: 'Amadou Diallo',
  role: 'Opérateur',
  avatar: 'https://images.unsplash.com/photo-1531384441138-2736e62e0919?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=774&q=80',
};

// Notifications simulées
export const mockNotifications: AlertNotification[] = [
  {
    id: '1',
    type: 'warning',
    title: 'Niveau de grain faible',
    message: 'Le niveau de grain dans le réservoir est inférieur à 15%. Pensez à ajouter du grain pour éviter une interruption.',
    time: 'Il y a 5 min',
    read: false
  },
  {
    id: '2',
    type: 'error',
    title: 'Surchauffe détectée',
    message: 'La température du moteur a dépassé le seuil normal. Un ralentissement automatique a été appliqué.',
    time: 'Il y a 23 min',
    read: false
  },
  {
    id: '3',
    type: 'info',
    title: 'Maintenance programmée',
    message: 'Une maintenance préventive est recommandée d\'ici 2 jours. Consultez le guide d\'entretien.',
    time: 'Il y a 2h',
    read: true
  },
  {
    id: '4',
    type: 'success',
    title: 'Mise à jour terminée',
    message: 'La dernière mise à jour du firmware a été installée avec succès. De nouvelles fonctionnalités sont disponibles.',
    time: 'Hier',
    read: true
  }
];

// Tâches de maintenance simulées
export const mockMaintenanceTasks: MaintenanceTask[] = [
  {
    id: 'm1',
    title: 'Nettoyage des filtres',
    description: 'Retirer et nettoyer les filtres de la trémie et de la chambre de broyage',
    dueDate: '2025-09-07',
    completed: false,
    priority: 'high'
  },
  {
    id: 'm2',
    title: 'Vérification des courroies',
    description: 'Inspecter la tension et l\'usure des courroies d\'entraînement',
    dueDate: '2025-09-10',
    completed: false,
    priority: 'medium'
  },
  {
    id: 'm3',
    title: 'Graissage des roulements',
    description: 'Appliquer de la graisse sur tous les points de lubrification',
    dueDate: '2025-09-15',
    completed: false,
    priority: 'low'
  }
];

// Données d'utilisation du moulin
export const millUsageData: MillUsageData[] = [
  { date: '2025-08-30', hoursUsed: 5.2, grainProcessed: 42, efficiency: 89, grainType: 'millet' },
  { date: '2025-08-31', hoursUsed: 3.8, grainProcessed: 31, efficiency: 92, grainType: 'corn' },
  { date: '2025-09-01', hoursUsed: 6.1, grainProcessed: 50, efficiency: 87, grainType: 'millet' },
  { date: '2025-09-02', hoursUsed: 2.5, grainProcessed: 20, efficiency: 91, grainType: 'wheat' },
  { date: '2025-09-03', hoursUsed: 4.7, grainProcessed: 38, efficiency: 88, grainType: 'rice' },
  { date: '2025-09-04', hoursUsed: 5.5, grainProcessed: 45, efficiency: 90, grainType: 'millet' },
  { date: '2025-09-05', hoursUsed: 3.2, grainProcessed: 26, efficiency: 93, grainType: 'corn' }
];

// Statistiques hebdomadaires simulées
export const weeklyStatistics = {
  totalProcessed: 252,
  avgEfficiency: 90,
  maintenanceAlerts: 2,
  energyConsumption: 87.5,
  topPerformingGrain: 'millet'
};
