import {Stack} from "@chakra-ui/react";
import NavigationBar from "@/components/ui/Navigation/NavigationBar.tsx";
import UserDock from "@/components/ui/Navigation/UserDock.tsx";

const Sidebar = () => {
    return (
        <Stack justify={"space-between"} h={"100%"} padding={3} sm={{display: "none"}} md={{display: "flex"}}>
            <NavigationBar/>
            <UserDock/>
        </Stack>
    )
}

export default Sidebar;