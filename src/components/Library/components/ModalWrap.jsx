import { useContext } from "react"
import { Modal } from "react-bootstrap"
import { ModalContext } from "../context/ModalContext"

export default function ModalWrap({children}) {
    const {closeModal} = useContext(ModalContext);
    return (
        <Modal show={!!children} onHide={closeModal} centered>
            <Modal.Header closeButton></Modal.Header>
            <Modal.Body>
                {children}
            </Modal.Body>
        </Modal>
    )
}