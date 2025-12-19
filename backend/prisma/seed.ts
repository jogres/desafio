import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// Números no formato E.164 (serão normalizados pelo validador)
const contacts = [
  {
    name: 'Ana Silva',
    email: 'ana.silva@example.com',
    phone: '+5511987654321', // Brasil - São Paulo
  },
  {
    name: 'Bruno Santos',
    email: 'bruno.santos@example.com',
    phone: '+5521912345678', // Brasil - Rio de Janeiro
  },
  {
    name: 'Carlos Oliveira',
    email: 'carlos.oliveira@example.com',
    phone: '+5531923456789', // Brasil - Belo Horizonte
  },
  {
    name: 'Diana Costa',
    email: 'diana.costa@example.com',
    phone: '+5541934567890', // Brasil - Curitiba
  },
  {
    name: 'Eduardo Lima',
    email: 'eduardo.lima@example.com',
    phone: '+5551945678901', // Brasil - Porto Alegre
  },
  {
    name: 'Fernanda Alves',
    email: 'fernanda.alves@example.com',
    phone: '+5561956789012', // Brasil - Brasília
  },
  {
    name: 'Gabriel Rocha',
    email: 'gabriel.rocha@example.com',
    phone: '+5571967890123', // Brasil - Salvador
  },
  {
    name: 'Helena Martins',
    email: 'helena.martins@example.com',
    phone: '+5581978901234', // Brasil - Recife
  },
  {
    name: 'Igor Ferreira',
    email: 'igor.ferreira@example.com',
    phone: '+12125551234', // EUA - Nova York
  },
  {
    name: 'Julia Ribeiro',
    email: 'julia.ribeiro@example.com',
    phone: '+442071234567', // Reino Unido - Londres
  },
];

async function main() {
  console.log('🌱 Seeding database...');

  for (const contact of contacts) {
    await prisma.contact.upsert({
      where: { email: contact.email },
      update: {},
      create: contact,
    });
  }

  console.log(`✅ Seeded ${contacts.length} contacts`);
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

