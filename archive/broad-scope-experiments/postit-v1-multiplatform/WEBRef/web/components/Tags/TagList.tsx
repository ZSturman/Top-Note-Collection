'use client';
import { useTagContext } from '../../context/TagContext';
import { formatDate } from '@client/utils';

const TagList = () => {
  const { tags, handleAddTag, handleDeleteTag, handleUpdateTag } = useTagContext();

  if (!tags) return <p>Loading...</p>;


  return (
    <>
      <div>
        <button onClick={() => handleAddTag()}>Add Tag</button>
        {tags.length > 0 ? (
          <ul className="flex flex-row flex-wrap">
            {tags.map((tag, index) => (
              <li key={index} className="border-2 border-white p-3 m-2">
                <button
                  className="bg-red-800 rounded-md p-3"
                  onClick={() => handleDeleteTag(tag.id)}
                >
                  Delete
                </button>
                <button
                  className="p-3 bg-blue-900 text-white rounded-md"
                  onClick={() => handleUpdateTag(tag)}
                >
                  Update
                </button>
                <br />
                id: {tag.id}, <br />
                Name: {tag.name}, <br /> Created At:{' '}
                {formatDate(tag.created_at)}, <br /> Last Used At:{' '}
                {formatDate(tag.last_used_at)}, <br /> Use Count:{' '}
                {tag.use_count}
              </li>
            ))}
          </ul>
        ) : (
          <p>No tags found.</p>
        )}
      </div>
    </>
  );
};

export default TagList;
