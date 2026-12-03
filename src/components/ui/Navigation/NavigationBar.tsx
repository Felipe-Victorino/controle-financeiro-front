import {MdCategory, MdHome, MdSettings, MdSwapHoriz, MdWallet} from "react-icons/md";
import {Button, For, Icon, Stack} from "@chakra-ui/react";
import {useNavigate} from "react-router-dom";

const NavigationBar = () => {

    const navigate = useNavigate();

    const navLinks = [
        {name: "Página Inicial", link: "/home", icon: <MdHome/>},
        {name: "Categorias", link: "/categories", icon: <MdCategory/>},
        {name: "Carteiras", link: "/wallets", icon: <MdWallet/>},
        {name: "Transações", link: "/transactions", icon: <MdSwapHoriz/>},
        {name: "Configurações", link: "/settings", icon: <MdSettings/>}
    ]

    return (
        <Stack>
            <For each={navLinks}>
                {(item, index) => (
                    <Button
                        w={"100%"}
                        size={"xl"}
                        key={index}
                        onClick={() => navigate(item.link)}
                        variant={"ghost"}
                        justifyContent={"start"}
                    >
                        <Icon size={"lg"}>
                            {item.icon}
                        </Icon>

                        {item.name}
                    </Button>
                )}
            </For>
        </Stack>

    )
}

export default NavigationBar;