-- ============================================================
-- 📌 SHARED — شغّلي هذا أولاً في Supabase SQL Editor
-- ============================================================

create table parking_spots (
  id           serial primary key,
  name         text not null,
  status       text not null default 'available',
  last_updated timestamptz default now()
);

create table gate_commands (
  id         serial primary key,
  spot_id    int references parking_spots(id),
  command    text not null default 'closed',
  created_at timestamptz default now()
);

-- تفعيل Realtime (الفرونت اند يحتاجه للتحديث الفوري)
alter publication supabase_realtime add table parking_spots;
