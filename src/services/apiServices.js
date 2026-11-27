// import { image } from "html2canvas/dist/types/css/types/image";
import axiosServices from "../api/axiosServices";

export const addResumeAPI = async(reqBody) => {
    return await axiosServices('POST', '/resumes', reqBody)
}

export const displayResumeAPI = async() => {
    return await axiosServices('GET', '/resumes', {})
}

export const deleteResumeAPI = async(id) => {
    return await axiosServices('DELETE',`/resumes/${id}`, {})
}

export const viewResumeAPI = async(id) => {
    return await axiosServices('GET',`/resumes/${id}`, {})
}

export const editResumeAPI = async(id, reqBody) => {
    return await axiosServices('PUT',`/resume/${id}`, reqBody)
}

export const downloadResumeAPI = async(reqBody) => {
    return await axiosServices('POST', '/history', reqBody)
}

export const displayDownloadAPI = async() => {
    return await axiosServices('GET', '/history',{})
}

export const uploadToCloudinary = async(imageData) => {

    const formData = new FormData()

    formData.append('file', imageData)
    formData.append(
        'upload_preset', 
        'resume_builder'
    )
    const response = await fetch ('https://api.cloudinary.com/v1_1/o6r92rd9/image/upload',{
        method: 'post',
        body: formData
    })

    const result = await response.json()
    return result
}
