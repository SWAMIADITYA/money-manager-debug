import { useEffect, useState } from "react";
import UserService from "../services/userService";
import toast from "react-hot-toast";



function useCategories() {
    const [categories, setCategories] = useState([]);
    const [isFetching, setIsFetching] = useState(true);
    

    // useEffect(() => {
    //     const getCategories = async () => {
    //         try {
    //             const response = await UserService.get_categories();

    //             if (response.data.status === "SUCCESS") {
    //                 setCategories(response.data.response);
    //             } else {
    //                 toast.error("Something went wrong while fetching categories.");
    //             }
    //         } catch (error) {
    //             if (error.response) {
    //                 toast.error(error.response.data.response);
    //             } else {
    //                 toast.error("Failed to fetch all categories: Try again later!");
    //             }
    //         } finally {
    //             setIsFetching(false);
    //         }
    //     };

    //     getCategories();
    // }, []);


    useEffect(() => {
    const getCategories = async () => {
        try {
            const response = await UserService.get_categories();

            // ✅ DEBUG LOGS
            console.log("📦 Raw category API response:", response);
            console.log("✅ Category data:", response.data.response);

            if (response.data.status === "SUCCESS") {
                setCategories(response.data.response);
            } else {
                toast.error("Something went wrong while fetching categories.");
            }
        } catch (error) {
            console.error("❌ Error fetching categories:", error);
            if (error.response) {
                toast.error(error.response.data.response);
            } else {
                toast.error("Failed to fetch all categories: Try again later!");
            }
        } finally {
            setIsFetching(false);
        }
    };

    getCategories();
}, []);


    
    return [categories, isFetching];
}

export default useCategories;
