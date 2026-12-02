import {AvatarFallback, AvatarGroup, AvatarRoot, Button, HStack} from "@chakra-ui/react";
import {useNavigate} from "react-router-dom";
import {MdLogout} from "react-icons/md";
import React from "react";
import AuthService from "@/services/AuthService.ts";

const UserDock = () => {

    const navigate = useNavigate();
    const username = AuthService.instance.getCurrentUsername() || "Wayne";
    const logOut = async (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
        e.preventDefault();
        await AuthService.instance.logout();
        localStorage.clear();
        sessionStorage.clear();
        navigate("/login");
    }

    return (
        <HStack
            w={"100%"}
            gap={"2em"}
            justify={"space-between"}
        >
            <Button
                variant="surface"
                onClick={
                    (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
                        e.preventDefault()
                        navigate("/user")
                    }
                }
            >
                <HStack w={"100%"} justify={"flex-start"}>
                    <AvatarGroup>
                        <AvatarRoot size={"xs"}>
                            <AvatarFallback/>
                        </AvatarRoot>
                    </AvatarGroup>
                    {username}
                </HStack>
            </Button>


            <Button
                onClick={(e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => logOut(e)}
                variant="surface">
                <MdLogout/>Sair
            </Button>
        </HStack>
    )
}

export default UserDock;