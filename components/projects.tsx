import { ProjectCard } from '@/components/project-card';

const projects = [
  {
    title: 'Ale Informatica',
    description:
      'E-commerce completo para loja de informática com app Android publicado na Play Store. Sistema de catálogo de produtos, carrinho e gestão de vendas.',
    image: '/images/projetoloja.jpg',
    tags: ['React Native', 'Node.js', 'Android'],
    github: 'https://github.com/AlejandroTurtle/App-Ale-Informatica',
    playStore:
      'https://play.google.com/store/apps/details?id=com.aleinformatica&pcampaignid=web_share',
  },
  {
    title: 'WatchPal API',
    description:
      'API para aplicativo de gerenciamento de séries e filmes. Sistema de watchlist, avaliações e recomendações personalizadas.',
    image: '/images/WatchPal.jpeg',
    tags: ['Node.js', 'PostgreSQL', 'REST API'],
    github: 'https://github.com/AlejandroTurtle/WatchPalApi',
    demo: 'https://www.mediafire.com/folder/b5n8nuhyzys7b/Apps',
  },
  {
    title: 'Manual de Padrinhos',
    description:
      'Aplicação web para organização de casamentos. Sistema para gerenciar padrinhos, tarefas, cronograma e informações do evento.',
    image: '/images/padrinhos.png',
    tags: ['React', 'Node.js', 'MongoDB'],
    github: 'https://github.com/AlejandroTurtle/meu-manual-de-padrinhos',
    demo: 'https://meu-manual-de-padrinhos.vercel.app/',
  },
  {
    title: 'API Loja',
    description:
      'API RESTful completa para gerenciamento de loja online. Controllers, models, repositórios e serviços para gestão de produtos, clientes e pedidos.',
    image: '/images/apiloja.png',
    tags: ['Node.js', 'Express', 'REST API'],
    github: 'https://github.com/AlejandroTurtle/API-LOJA',
  },
  {
    title: 'Sistema de Apontamentos',
    description:
      'Sistema completo de agendamento e gestão de apontamentos com calendário interativo, controle de horários e notificações.',
    image: '/images/projetoapontamento.png',
    tags: ['React', 'Node.js', 'Calendar'],
    github: 'https://github.com/AlejandroTurtle/API-Apontamento',
  },
  {
    title: 'CRUD MVC C#',
    description:
      'Sistema CRUD completo implementando o padrão MVC em C#. Controllers, Models, Views e operações de Create, Read, Update e Delete.',
    image: '/images/mvccsharp.png',
    tags: ['C#', 'MVC', '.NET', 'SQL Server'],
    github: 'https://github.com/AlejandroTurtle/Crud-MVC',
  },
  {
    title: 'API Livros',
    description:
      'API desenvolvida em C# para gerenciamento de biblioteca. Sistema completo de CRUD para livros, autores e categorias com Entity Framework.',
    image: '/images/apilivros.png',
    tags: ['C#', '.NET', 'Entity Framework'],
    github: 'https://github.com/AlejandroTurtle/API-Livros',
  },
  {
    title: 'API Delivery',
    description:
      'API completa para sistema de delivery em C#. Gerenciamento de pedidos, restaurantes, produtos e entregas com autenticação e autorização.',
    image: '/images/apidelivery.png',
    tags: ['C#', '.NET', 'REST API', 'SQL Server'],
    github: 'https://github.com/AlejandroTurtle/DELIVERY-API',
  },
  {
    title: 'API Ale Informatica',
    description:
      'Backend Node.js para o aplicativo Ale Informatica. API robusta com endpoints para produtos, categorias, usuários e carrinho de compras.',
    image: '/images/apialeinformatica.png',
    tags: ['Node.js', 'Express', 'MongoDB'],
    github: 'https://github.com/AlejandroTurtle/API-AleInformatica',
  },
];

export function Projects() {
  return (
    <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6 text-balance">
            Projetos em Destaque
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Uma seleção dos meus principais trabalhos, demonstrando expertise em
            desenvolvimento backend, APIs RESTful, sistemas de gerenciamento e
            aplicações mobile.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
}
