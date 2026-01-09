import { useEffect, useRef, useState } from "react";
import type { CommentType } from "../App";
import Action from "./Action";
import { ChevronDown, ChevronUp } from "lucide-react";


const Comment = ({ comment, handleInsertNode, handleEditNode, handleDeleteNode }: { comment: CommentType, handleInsertNode: any, handleEditNode: any, handleDeleteNode: any }) => {
  const [input, setInput] = useState<string>("");
  const [editMode, setEditMode] = useState<boolean>(false);
  const [showInput, setShowInput] = useState<boolean>(false);
  const [expand, setExpand] = useState<boolean>(false);
  const inputRef = useRef<HTMLSpanElement>(null);

  function onAddComment() {
    if (editMode) {
      handleEditNode(comment.id, inputRef?.current?.innerText);
    } else {
      setExpand(true)
      handleInsertNode(comment.id, input);
      setShowInput(false);
      setInput("")
    }
    setEditMode(false)
  }

  const handleNewComment = () => {
    setShowInput(true);
    setExpand(!expand)
  }

  useEffect(() => {
    inputRef.current?.focus()
  }, [editMode])

  const handleDelete = () => {
    handleDeleteNode(comment.id)
  }

  return (
    <div>
      <div className={comment.id === 1 ? "inputContainer" : "commentContainer"}>
        {comment.id === 1 ?
          <>
            <input value={input} onChange={(e) => setInput(e.target.value)} type="text" className="inputContainer__input first-input" autoFocus placeholder="Type comment..." />
            <Action type="COMMENT" className="reply comment" handleClick={onAddComment} />
          </>
          :
          <>
            <span ref={inputRef} contentEditable={editMode} suppressContentEditableWarning style={{ wordWrap: "break-word" }}>{comment.name}</span>
            <div style={{ display: "flex", marginTop: "5px", gap: 5 }}>
              {
                editMode ?
                  <>
                    <Action type="SAVE" className="reply " handleClick={onAddComment} />

                    <Action
                      type="CANCEL"
                      className="reply"
                      handleClick={() => {
                        const el = inputRef.current;

                        if (el && comment.name) {
                          el.innerText = comment.name;
                        }

                        setEditMode(false);
                      }}
                    />

                  </> :
                  <>
                    <Action type={
                      <div style={{ display: "flex", alignItems: "center" }}>
                        {
                          expand ?
                            <ChevronUp /> : <ChevronDown />}
                        REPLY

                      </div>

                    } className="reply " handleClick={handleNewComment} />
                    <Action type="EDIT" className="reply " handleClick={() => { setEditMode(true) }} />
                    <Action type="DELETE" className="reply " handleClick={handleDelete} />
                  </>
              }

            </div>
          </>
        }
      </div>
      <div style={{ display: expand ? "block" : "none", paddingLeft: "25px" }}>
        {
          showInput &&
          <div className="inputContainer">
            <input value={input} onChange={(e) => setInput(e.target.value)} type="text" className="inputContainer__input" />
            <Action type="REPLY" className="reply" handleClick={onAddComment} />
            <Action type="CANCEL" className="reply" handleClick={() => setShowInput(false)} />

          </div>

        }
        {
          comment.items.map((cmnt) =>
            <Comment key={cmnt.id} comment={cmnt} handleInsertNode={handleInsertNode} handleEditNode={handleEditNode} handleDeleteNode={handleDeleteNode} />
          )
        }
      </div>
    </div>);
};

export default Comment;
