# Database

## Overview

- **ORM:** Prisma
- **Host:** Supabase (managed PostgreSQL)
- **Schema file:** `prisma/schema.prisma` — this is the source of truth
- **Migrations:** Auto-generated in `prisma/migrations/` — never edit manually
- **Seed data:** `prisma/seed.ts` — must contain 20+ real Tamil Nadu temples

---

## Key Rule

> All temples in the database must be **real and verifiable**. Never fabricate temple data.

---

## Schema

```prisma
model Temple {
  id            String    @id @default(cuid())
  slug          String    @unique          // URL: "arulmigu-meenakshi-amman"
  name          String
  deity         String
  description   String    @db.Text
  history       String?   @db.Text
  address       String
  district      String
  state         String    @default("Tamil Nadu")
  pincode       String?
  latitude      Float?
  longitude     Float?
  poojaTimings  String?   @db.Text         // Stored as JSON string
  contactPhone  String?
  contactEmail  String?
  imageUrl      String?
  isVerified    Boolean   @default(false)
  createdAt     DateTime  @default(now())
  updatedAt     DateTime  @updatedAt

  festivals     Festival[]
  donations     Donation[]
  bookings      Booking[]
  familyTemples FamilyTemple[]
}

model User {
  id            String    @id @default(cuid())
  supabaseId    String    @unique           // Links to Supabase Auth user
  name          String
  email         String    @unique
  nativePlace   String?
  district      String?
  state         String?
  isNRI         Boolean   @default(false)
  country       String?
  avatarUrl     String?
  createdAt     DateTime  @default(now())

  families      FamilyMember[]
  donations     Donation[]
  bookings      Booking[]
}

model Family {
  id            String    @id @default(cuid())
  familyName    String
  nativeVillage String?
  district      String?
  createdAt     DateTime  @default(now())

  members       FamilyMember[]
  temples       FamilyTemple[]
}

model FamilyMember {
  id        String  @id @default(cuid())
  familyId  String
  userId    String
  role      String  @default("member")     // "admin" | "member"
  family    Family  @relation(fields: [familyId], references: [id])
  user      User    @relation(fields: [userId], references: [id])

  @@unique([familyId, userId])
}

model FamilyTemple {
  id              String  @id @default(cuid())
  familyId        String
  templeId        String
  isKulaDeivm     Boolean @default(true)   // Is this the family's Kula Deivam?
  family          Family  @relation(fields: [familyId], references: [id])
  temple          Temple  @relation(fields: [templeId], references: [id])

  @@unique([familyId, templeId])
}

model Festival {
  id          String    @id @default(cuid())
  templeId    String
  name        String
  description String?   @db.Text
  startDate   DateTime
  endDate     DateTime?
  isRecurring Boolean   @default(true)
  temple      Temple    @relation(fields: [templeId], references: [id])
}

model Donation {
  id          String    @id @default(cuid())
  templeId    String
  userId      String?
  amount      Float
  currency    String    @default("INR")
  purpose     String?                       // "renovation" | "festival" | "daily"
  message     String?
  isAnonymous Boolean   @default(false)
  status      String    @default("pending") // "pending" | "completed" | "failed"
  createdAt   DateTime  @default(now())
  temple      Temple    @relation(fields: [templeId], references: [id])
  user        User?     @relation(fields: [userId], references: [id])
}

model Booking {
  id          String    @id @default(cuid())
  templeId    String
  userId      String
  ritualType  String                        // "archana" | "abhishekam" | "homam"
  scheduledAt DateTime
  isRemote    Boolean   @default(false)
  status      String    @default("pending")
  notes       String?
  amount      Float?
  createdAt   DateTime  @default(now())
  temple      Temple    @relation(fields: [templeId], references: [id])
  user        User      @relation(fields: [userId], references: [id])
}
```

---

## Commands

```bash
# Run migration after schema changes
npx prisma migrate dev --name <feature-name>

# Re-generate Prisma client (after schema changes)
npx prisma generate

# Seed the database
npx ts-node prisma/seed.ts

# Explore data visually
npx prisma studio
```

---

## Privacy Rules

- Community / caste fields are **always optional**
- Never expose community data publicly
- Treat as private user data — never include in public API responses
