// Mock data — to be replaced with Supabase queries in Phase 3: Link

export const mockUser = {
  id: "mock-user-001",
  full_name: "Carlos Rodríguez",
  email: "demo@ponzivenzo.com",
  role: "merchandiser",
};

export const mockSupervisor = {
  id: "mock-sup-001",
  full_name: "Ana Martínez",
  email: "supervisor@ponzivenzo.com",
  role: "supervisor",
  client: "Farmatodo",
};

export const mockStores = [
  {
    store_id: "store-001",
    name: "Farmatodo Las Mercedes",
    address: "Av. Las Mercedes, Caracas",
    master_lat: 10.4932,
    master_lng: -66.8531,
    status: "pending" as const,
  },
  {
    store_id: "store-002",
    name: "Farmatodo Chacao",
    address: "Calle Mohedano, El Rosal",
    master_lat: 10.5012,
    master_lng: -66.8461,
    status: "pending" as const,
  },
  {
    store_id: "store-003",
    name: "Farmatodo La Trinidad",
    address: "C.C. La Trinidad, Caracas",
    master_lat: 10.4788,
    master_lng: -66.8401,
    status: "pending" as const,
  },
  {
    store_id: "store-004",
    name: "Farmatodo Altamira",
    address: "Av. Luis Roche, Altamira",
    master_lat: 10.5056,
    master_lng: -66.8524,
    status: "pending" as const,
  },
  {
    store_id: "store-005",
    name: "Farmatodo Chuao",
    address: "Av. Río de Janeiro, Chuao",
    master_lat: 10.4881,
    master_lng: -66.8618,
    status: "pending" as const,
  },
];

export const mockRoute = {
  route_id: "route-001",
  route_date: new Date().toISOString().split("T")[0],
  store_ids: mockStores.map((s) => s.store_id),
};

export type StoreStatus = "pending" | "completed" | "skipped" | "anomaly";

export interface VisitRecord {
  visit_id: string;
  store_id: string;
  check_in_time: string;
  check_in_location: { lat: number; lng: number } | null;
  observations: string;
  status: StoreStatus;
  synced: boolean;
}

// ── Supervisor types ──────────────────────────────────────────────────────────

export type TaskType =
  | "restock"
  | "contact_manager"
  | "pricing_issue"
  | "display_damage"
  | "other";

export type TaskPriority = "high" | "medium" | "low";
export type TaskStatus = "open" | "in_progress" | "resolved";

export interface SupervisorTask {
  task_id: string;
  store_id: string;
  store_name: string;
  merchandiser_name: string;
  created_at: string;
  type: TaskType;
  description: string;
  priority: TaskPriority;
  status: TaskStatus;
}

export interface SupervisorReport {
  visit_id: string;
  store_id: string;
  store_name: string;
  store_address: string;
  merchandiser_name: string;
  check_in_time: string;
  duration_minutes: number;
  status: "completed" | "skipped" | "anomaly";
  observations: string;
  photos_count: number;
  location_verified: boolean;
  tasks_count: number;
}

export const mockTasks: SupervisorTask[] = [
  {
    task_id: "task-001",
    store_id: "store-001",
    store_name: "Farmatodo Las Mercedes",
    merchandiser_name: "Carlos Rodríguez",
    created_at: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    type: "restock",
    description: "Lineal de shampoo vacío en góndola central. Requiere reposición urgente de SKUs 1042 y 1045.",
    priority: "high",
    status: "open",
  },
  {
    task_id: "task-002",
    store_id: "store-002",
    store_name: "Farmatodo Chacao",
    merchandiser_name: "Luis Pérez",
    created_at: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
    type: "contact_manager",
    description: "Gerente de sucursal bloqueó acceso a área de bodega. Se necesita coordinación para el próximo reabastecimiento.",
    priority: "high",
    status: "open",
  },
  {
    task_id: "task-003",
    store_id: "store-004",
    store_name: "Farmatodo Altamira",
    merchandiser_name: "María González",
    created_at: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    type: "pricing_issue",
    description: "Etiquetas de precio del exhibidor no coinciden con el sistema POS. Diferencia de Bs. 12 en producto estrella.",
    priority: "medium",
    status: "in_progress",
  },
  {
    task_id: "task-004",
    store_id: "store-003",
    store_name: "Farmatodo La Trinidad",
    merchandiser_name: "Carlos Rodríguez",
    created_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    type: "display_damage",
    description: "Exhibidor de isla dañado en esquina inferior izquierda. Material de POP desprendido.",
    priority: "low",
    status: "resolved",
  },
  {
    task_id: "task-005",
    store_id: "store-005",
    store_name: "Farmatodo Chuao",
    merchandiser_name: "Luis Pérez",
    created_at: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    type: "restock",
    description: "Desabastecimiento en categoría cuidado corporal. Últimas 3 visitas registran el mismo faltante.",
    priority: "medium",
    status: "resolved",
  },
];

export const mockReports: SupervisorReport[] = [
  {
    visit_id: "visit-001",
    store_id: "store-001",
    store_name: "Farmatodo Las Mercedes",
    store_address: "Av. Las Mercedes, Caracas",
    merchandiser_name: "Carlos Rodríguez",
    check_in_time: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
    duration_minutes: 38,
    status: "anomaly",
    observations: "Lineal de shampoo vacío en góndola central. Se dejó nota al encargado. Requiere reposición urgente.",
    photos_count: 4,
    location_verified: true,
    tasks_count: 1,
  },
  {
    visit_id: "visit-002",
    store_id: "store-002",
    store_name: "Farmatodo Chacao",
    store_address: "Calle Mohedano, El Rosal",
    merchandiser_name: "Luis Pérez",
    check_in_time: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
    duration_minutes: 55,
    status: "anomaly",
    observations: "Gerente bloqueó acceso a bodega. Reabastecimiento parcial completado con stock disponible en piso.",
    photos_count: 6,
    location_verified: true,
    tasks_count: 1,
  },
  {
    visit_id: "visit-003",
    store_id: "store-003",
    store_name: "Farmatodo La Trinidad",
    store_address: "C.C. La Trinidad, Caracas",
    merchandiser_name: "María González",
    check_in_time: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
    duration_minutes: 42,
    status: "completed",
    observations: "Visita sin novedades. Planograma correcto, exhibidor limpio y surtido. Stock adecuado en todas las categorías.",
    photos_count: 3,
    location_verified: true,
    tasks_count: 0,
  },
  {
    visit_id: "visit-004",
    store_id: "store-004",
    store_name: "Farmatodo Altamira",
    store_address: "Av. Luis Roche, Altamira",
    merchandiser_name: "María González",
    check_in_time: new Date(Date.now() - 26 * 60 * 60 * 1000).toISOString(),
    duration_minutes: 30,
    status: "completed",
    observations: "Reabastecimiento completo. Se corrigió precios en etiquetas del exhibidor según lista oficial.",
    photos_count: 5,
    location_verified: true,
    tasks_count: 1,
  },
  {
    visit_id: "visit-005",
    store_id: "store-005",
    store_name: "Farmatodo Chuao",
    store_address: "Av. Río de Janeiro, Chuao",
    merchandiser_name: "Carlos Rodríguez",
    check_in_time: new Date(Date.now() - 27 * 60 * 60 * 1000).toISOString(),
    duration_minutes: 0,
    status: "skipped",
    observations: "Sucursal cerrada por inventario interno. Coordinado reprogramar visita para mañana.",
    photos_count: 1,
    location_verified: false,
    tasks_count: 0,
  },
  {
    visit_id: "visit-006",
    store_id: "store-001",
    store_name: "Farmatodo Las Mercedes",
    store_address: "Av. Las Mercedes, Caracas",
    merchandiser_name: "Luis Pérez",
    check_in_time: new Date(Date.now() - 50 * 60 * 60 * 1000).toISOString(),
    duration_minutes: 45,
    status: "completed",
    observations: "Visita de rutina completada. Planograma actualizado con nuevos materiales de temporada.",
    photos_count: 4,
    location_verified: true,
    tasks_count: 0,
  },
];
