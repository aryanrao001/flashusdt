import Swal from "sweetalert2";

export const showSuccess = (message, title = "Success") => {
  Swal.fire({
    icon: "success",
    title,
    text: message,
    confirmButtonColor: "#6366f1", // indigo-500
  });
};

export const showError = (message, title = "Error") => {
  Swal.fire({
    icon: "error",
    title,
    text: message,
    confirmButtonColor: "#ef4444", // red-500
  });
};

export const showInfo = (message, title = "Info") => {
  Swal.fire({
    icon: "info",
    title,
    text: message,
    confirmButtonColor: "#3b82f6",
  });
};
