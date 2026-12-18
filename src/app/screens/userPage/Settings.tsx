import { Box } from "@mui/material";
import CloudDownloadIcon from "@mui/icons-material/CloudDownload";
import Button from "@mui/material/Button";
import { useGlobal } from "../../hooks/useGlobal";
import { useState } from "react";
import { MemberUpdateInput } from "../../../lib/types/member";
import { T } from "../../../lib/types/common";
import { sweetErrorHandling, sweetTopSmallSuccessAlert } from "../../../lib/sweetAlert";
import { Messages, serverApi } from "../../../lib/config";
import MemberService from "../../services/MemberService";

export function Settings() {
  const { authMember, setAuthMember } = useGlobal();

  const [memberImage, setMemberImage] = useState<string>(
    authMember?.memberImage
      ? `${serverApi}/${authMember.memberImage}`
      : "/icons/default-user.svg"
  );

  const [memberUpdateInput, setMemberUpdateInput] =
    useState<MemberUpdateInput>({
      _id: authMember?._id.toString() ?? "", 
      memberNick: authMember?.memberNick ?? "",
      memberPhone: authMember?.memberPhone ?? "",
      memberAddress: authMember?.memberAddress ?? "",
      memberDesc: authMember?.memberDesc ?? "",
      memberImage: authMember?.memberImage ?? "",
    });

  const memberPhoneHandler = (e: T) => {
    memberUpdateInput.memberPhone = e.target.value;
    setMemberUpdateInput({...memberUpdateInput});
  }

  const memberAddressHandler = (e: T) => {
    memberUpdateInput.memberAddress = e.target.value;
    setMemberUpdateInput({...memberUpdateInput});
  }

  const memberDescHandler = (e: T) => {
    memberUpdateInput.memberDesc= e.target.value;
    setMemberUpdateInput({...memberUpdateInput});
  }

  const handleSubmitButton = async () => {
    try{
      if(!authMember) throw new Error(Messages.error2);
      if(memberUpdateInput.memberNick === "" 
        || memberUpdateInput.memberPhone === "" 
        || memberUpdateInput.memberAddress === "" 
        || memberUpdateInput.memberDesc === ""
      ) {
        throw new Error(Messages.error3);
      }
        const member = new MemberService();
        const result = await member.updateMember(memberUpdateInput);
        setAuthMember(result);

        await sweetTopSmallSuccessAlert("Modified succesfully", 700);
    } catch(err) {
      console.log(err);
      sweetErrorHandling(err).then();
    }
  };

  const handleImageViewer = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file) return;

    console.log("File:", file);

    const validateImageTypes = [
        "image/jpeg",
        "image/jpg",
        "image/png"
    ];

    if (!validateImageTypes.includes(file.type)) {
        sweetErrorHandling(Messages.error5);
        return;
    }

    memberUpdateInput.memberImage = file;

    setMemberUpdateInput({
        ...memberUpdateInput
    });

    setMemberImage(URL.createObjectURL(file));
};
  return (
    <Box className={"settings"}>
      <Box className={"member-media-frame"}>
        <img src={memberImage} className={"mb-image"} />

        <div className={"media-change-box"}>
            <span>Upload image</span>
            <p>JPG, JPEG, PNG formats only!</p>

            <div className={"up-del-box"}>
                <Button component="label">
                    <CloudDownloadIcon />

                    <input
                        type="file"
                        hidden
                        accept="image/jpeg,image/png"
                        onChange={handleImageViewer}
                    />
                </Button>
            </div>
        </div>
    </Box>
      <Box className={"input-frame"}>
        <div className={"long-input"}>
          <label className={"spec-label"}>Username</label>
          <input
            className={"spec-input mb-nick"}
            type="text"
            placeholder={authMember?.memberNick}
            value={memberUpdateInput.memberNick}
            name="memberNick"
            onChange={memberDescHandler}
          />
        </div>
      </Box>
      <Box className={"input-frame"}>
        <div className={"short-input"}>
          <label className={"spec-label"}>Phone</label>
          <input
            className={"spec-input mb-phone"}
            type="text"
            placeholder={authMember?.memberPhone ?? "no phone"}
            value={memberUpdateInput.memberPhone}
            name="memberPhone"
            onChange={memberPhoneHandler}
          />
        </div>
        <div className={"short-input"}>
          <label className={"spec-label"}>Address</label>
          <input
            className={"spec-input  mb-address"}
            type="text"
            placeholder={authMember?.memberAddress ?? "no address"}
            value={memberUpdateInput.memberAddress}
            name="memberAddress"
            onChange={memberAddressHandler}
          />
        </div>
      </Box>
      <Box className={"input-frame"}>
        <div className={"long-input"}>
          <label className={"spec-label"}>Description</label>
          <textarea
            className={"spec-textarea mb-description"}
            placeholder={authMember?.memberDesc ?? "no description"}
            value={memberUpdateInput.memberDesc}
            name="memberDesc"
            onChange={memberDescHandler}
          />
        </div>
      </Box>
      <Box className={"save-box"}>
        <Button variant={"contained"} onClick={handleSubmitButton}>Save</Button>
      </Box>
    </Box>
  );
}
