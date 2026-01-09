import { useState } from "react";
import Comment from "./components/Comment";
import useNode from "./hooks/useNode";

export type CommentType = {
  id: number,
  name?: string;
  items: CommentType[]
}

const comments: CommentType =
{
  id: 1,
  items: [],
};

function App() {
  const [commentsData, setCommentsData] = useState<CommentType>(comments);

  const { insertNode, editNode, deleteNode } = useNode();

  const handleInsertNode = (folderId: number, item: string) => {
    const finalStructure = insertNode(commentsData, folderId, item);
    setCommentsData(finalStructure)
  }
  const handleEditNode = (folderId: number, value: string) => {
    const finalStructure = editNode(commentsData, folderId, value);
    setCommentsData(finalStructure)
  }
  const handleDeleteNode = (folderId: number) => {
    const finalStructure = deleteNode(commentsData, folderId);
    const temp = { ...finalStructure };
    setCommentsData(temp)

  }

  return (
    <>
      <Comment handleInsertNode={handleInsertNode} handleEditNode={handleEditNode} handleDeleteNode={handleDeleteNode} comment={commentsData} />
    </>
  );
}

export default App;
