"use client"

import * as React from "react"

import { NavDocuments } from "@/components/nav-documents"
import { NavMain } from "@/components/nav-main"
import { NavSecondary } from "@/components/nav-secondary"
import { NavUser } from "@/components/nav-user"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import { LayoutDashboardIcon, BookOpenIcon, VideoIcon, ClipboardListIcon, AwardIcon, CalendarIcon, BarChart2Icon, Settings2Icon, CircleHelpIcon, SearchIcon, FileTextIcon, FolderIcon, BookMarkedIcon, CommandIcon } from "lucide-react"
import Link from "next/link"

const data = {
  user: {
    name: "Hope Miguel",
    email: "hope@example.com",
  },
  navMain: [
    {
      title: "Início",
      url: "/dashboard",
      icon: (
        <LayoutDashboardIcon />
      ),
    },
    {
      title: "Meus Cursos",
      url: "/dashboard/cursos",
      icon: (
        <BookOpenIcon />
      ),
    },
    {
      title: "Aulas",
      url: "/dashboard/aulas",
      icon: (
        <VideoIcon />
      ),
    },
    {
      title: "Avaliações",
      url: "/dashboard/avaliacoes",
      icon: (
        <ClipboardListIcon />
      ),
    },
    {
      title: "Certificados",
      url: "/dashboard/certificados",
      icon: (
        <AwardIcon />
      ),
    },
  ],
  navClouds: [
    {
      title: "Material de Apoio",
      icon: (
        <FolderIcon />
      ),
      isActive: true,
      url: "#",
      items: [
        {
          title: "Documentos",
          url: "#",
        },
        {
          title: "Arquivados",
          url: "#",
        },
      ],
    },
    {
      title: "Fórum",
      icon: (
        <FileTextIcon />
      ),
      url: "#",
      items: [
        {
          title: "Discussões Activas",
          url: "#",
        },
        {
          title: "Arquivados",
          url: "#",
        },
      ],
    },
    {
      title: "Comunidade",
      icon: (
        <FileTextIcon />
      ),
      url: "#",
      items: [
        {
          title: "Grupos",
          url: "#",
        },
        {
          title: "Eventos",
          url: "#",
        },
      ],
    },
  ],
  navSecondary: [
    {
      title: "Configurações",
      url: "#",
      icon: (
        <Settings2Icon />
      ),
    },
    {
      title: "Suporte",
      url: "#",
      icon: (
        <CircleHelpIcon />
      ),
    },
    
  ],
  documents: [
    {
      name: "Material de Apoio",
      url: "#",
      icon: (
        <BookMarkedIcon />
      ),
    },
    {
      name: "Meu Progresso",
      url: "#",
      icon: (
        <BarChart2Icon />
      ),
    },
    {
      name: "Calendário",
      url: "#",
      icon: (
        <CalendarIcon />
      ),
    },
  ],
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="offcanvas" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              className="data-[slot=sidebar-menu-button]:p-1.5!"
            >
              <Link href="/">
                <CommandIcon className="size-5!" />
                <span className="text-base font-semibold">AvMental</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
       <NavMain items={data.navMain} />
        <NavDocuments items={data.documents} />
        <NavSecondary items={data.navSecondary} className="mt-auto" />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
    </Sidebar>
  )
}