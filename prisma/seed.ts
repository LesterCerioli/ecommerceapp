import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  const categories = await Promise.all([
    prisma.category.upsert({
      where: { slug: 'eletronicos' },
      update: {},
      create: { name: 'Eletrônicos', slug: 'eletronicos' },
    }),
    prisma.category.upsert({
      where: { slug: 'roupas' },
      update: {},
      create: { name: 'Roupas', slug: 'roupas' },
    }),
    prisma.category.upsert({
      where: { slug: 'livros' },
      update: {},
      create: { name: 'Livros', slug: 'livros' },
    }),
  ])

  const adminPassword = await bcrypt.hash('admin123', 12)
  await prisma.user.upsert({
    where: { email: 'admin@ecommerce.com' },
    update: {},
    create: {
      email: 'admin@ecommerce.com',
      password: adminPassword,
      name: 'Admin',
      role: 'ADMIN',
    },
  })

  const customerPassword = await bcrypt.hash('customer123', 12)
  await prisma.user.upsert({
    where: { email: 'customer@ecommerce.com' },
    update: {},
    create: {
      email: 'customer@ecommerce.com',
      password: customerPassword,
      name: 'João Silva',
      role: 'CUSTOMER',
    },
  })

  await prisma.product.createMany({
    skipDuplicates: true,
    data: [
      {
        name: 'Smartphone XYZ Pro',
        description: 'Smartphone com câmera de 108MP e bateria de 5000mAh',
        price: 2499.99,
        stock: 50,
        categoryId: categories[0].id,
      },
      {
        name: 'Notebook UltraBook 15',
        description: 'Notebook com processador i7, 16GB RAM e SSD 512GB',
        price: 4999.0,
        stock: 20,
        categoryId: categories[0].id,
      },
      {
        name: 'Camiseta Básica Premium',
        description: 'Camiseta 100% algodão com modelagem slim fit',
        price: 79.9,
        stock: 200,
        categoryId: categories[1].id,
      },
      {
        name: 'Clean Code',
        description: 'Um guia de boas práticas para desenvolvimento de software por Robert C. Martin',
        price: 89.9,
        stock: 100,
        categoryId: categories[2].id,
      },
    ],
  })

  console.log('Seed concluído com sucesso.')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(() => prisma.$disconnect())
