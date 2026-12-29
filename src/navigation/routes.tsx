import { createNavigationContainerRef, NavigationContainer } from "@react-navigation/native"
import AppNavigation from "./appNavigation"

export const navigationRef = createNavigationContainerRef()
export const Routes = ()=>{
    return(
        <NavigationContainer 
        ref={navigationRef}
        >
            <AppNavigation/>
        </NavigationContainer>
    )
}