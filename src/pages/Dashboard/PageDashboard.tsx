import PageContainer from "@/components/ui/Containers/PageContainer.tsx";
import {useNavigate} from "react-router-dom";
import DashboardContainer from "@/components/ui/Containers/DashboardContainer.tsx";
import DashboardTitle from "@/components/ui/DashboardTitle/DashboardTitle.tsx";
import RecentTransactionsCard from "@/components/ui/DataCards/Summaries/RecentTransactionsCard.tsx";

import {Button, Card, Carousel, IconButton} from "@chakra-ui/react";
import type {LocationLinkCardType} from "@/types/DataCards.ts";
import {MdArrowBack, MdArrowForward} from "react-icons/md";
import AuthService from "@/services/AuthService.ts";
import {BalanceCard} from "@/components/ui/DataCards/Summaries/BalanceCard.tsx";


const PageDashboard = () => {

    const username: string = AuthService.instance.getCurrentUsername();
    return (
        <PageContainer>

            <DashboardContainer dashHeader={
                                     <DashboardTitle
                                        name={`Olá ${username}`}

                                        body={"Bem vindo ao serviço FinFin, este é seu dashboard"}
                                    />
                                }
            >
                <ActionsRow/>
                <BalanceCard title="Saldo total"/>

                <RecentTransactionsCard/>
            </DashboardContainer>

        </PageContainer>
    )
}


const LocationCard = ({data}: { data: LocationLinkCardType }) => {
    const navigate = useNavigate();
    return (
        <Card.Root>
            <Card.Body>
                <Card.Title>

                    {data.name}


                </Card.Title>
                <Card.Description>
                    {data.description}
                </Card.Description>
            </Card.Body>
            <Card.Footer justifyContent={"flex-end"}>
                <Button onClick={() => {
                    navigate(data.link);
                }
                }>
                    Ver mais
                </Button>

            </Card.Footer>

        </Card.Root>
    )
}

const locations: LocationLinkCardType[] = [
    {
        name: "Perfil",
        description: "Gerencie as suas preferências e dados",
        link: "/user"
    },
    {
        name: "Categorias",
        description: "Gerencie as suas categorias pessoais",
        link: "/categories"
    },
    {
        name: "Carteiras",
        description: "Gerencie as suas carteiras e carteiras que você pertence",
        link: "/wallets"
    },
    {
        name: "Transações",
        description: "Gerencie as suas transações realizadas",
        link: "/transactions"
    }
]

const ActionsRow = () => {

    return (
        <Carousel.Root
            slideCount={locations.length}
            slidesPerPage={3}
            gap={"0.5rem"}
            hideBelow={"md"}
        >
            <Carousel.Control justifyContent="center" gap="4" width="full">
                <Carousel.PrevTrigger asChild>
                    <IconButton size="xs" variant="outline">
                        <MdArrowBack/>
                    </IconButton>
                </Carousel.PrevTrigger>

                <Carousel.ItemGroup width="full">
                    {locations.map((_src, index) => (
                        <Carousel.Item key={index} index={index}>
                            <LocationCard data={_src}/>
                        </Carousel.Item>
                    ))}
                </Carousel.ItemGroup>

                <Carousel.NextTrigger asChild>
                    <IconButton size="xs" variant="outline">
                        <MdArrowForward/>
                    </IconButton>
                </Carousel.NextTrigger>
            </Carousel.Control>

            <Carousel.Indicators/>
        </Carousel.Root>
    )
}

export default PageDashboard;