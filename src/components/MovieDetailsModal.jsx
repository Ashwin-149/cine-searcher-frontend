import { Modal, Typography } from "neetoui";

const { Header, Body } = Modal;

const MovieDetailsModal = ({ isOpen, onClose }) => (
  <div className="w-full">
    <div className="space-y-6">
      <div className="space-y-8" />
    </div>
    <Modal isOpen={isOpen} onClose={onClose}>
      <Header description="Short description">
        <Typography id="dialog1Title" style="h2">
          They're creepy & they're kooky
        </Typography>
      </Header>
      <Body className="space-y-2">
        <Typography lineHeight="normal" style="body2">
          Somewhere out in space live the Herculoids! Zok, the laser-ray dragon!
          Igoo, the giant rock ape! Tundro, the tremendous! Gloop and Gleep, the
          formless, fearless wonders! With Zandor, their leader, and his wife,
          Tara, and son, Dorno, they team up to protect their planet from
          sinister invaders! All-strong! All-brave! All-heroes! They're the
          Herculoids!
        </Typography>
      </Body>
    </Modal>
  </div>
);

export default MovieDetailsModal;
