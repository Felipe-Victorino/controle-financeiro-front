import {

    Button,
    CloseButton,
    Drawer,

    Icon,
    Portal,

} from "@chakra-ui/react";
import {MdMenu,} from "react-icons/md";
import NavigationBar from "@/components/ui/Navigation/NavigationBar.tsx";
import UserDock from "@/components/ui/Navigation/UserDock.tsx";

const HeaderDrawer = () => {
    return (
        <Drawer.Root>
            <Drawer.Trigger asChild>
                <Button variant="ghost" size="md" base={{display: "block"}} md={{display: "none"}}>
                    <Icon>
                        <MdMenu/>
                    </Icon>
                </Button>
            </Drawer.Trigger>
            <Portal>
                <Drawer.Backdrop/>
                <Drawer.Positioner>
                    <Drawer.Content>
                        <Drawer.Header>
                            <Drawer.Title>Navegação</Drawer.Title>
                        </Drawer.Header>
                        <Drawer.Body>
                            <NavigationBar/>
                        </Drawer.Body>
                        <Drawer.Footer>
                            <UserDock/>
                        </Drawer.Footer>
                        <Drawer.CloseTrigger asChild>
                            <CloseButton size="sm"/>
                        </Drawer.CloseTrigger>
                    </Drawer.Content>
                </Drawer.Positioner>
            </Portal>
        </Drawer.Root>
    )
}

export default HeaderDrawer;